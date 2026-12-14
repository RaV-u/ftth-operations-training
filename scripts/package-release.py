"""Build or verify a public, commit-bound Offline ZIP."""

import argparse
import hashlib
import io
import json
from pathlib import Path, PurePosixPath
import re
import subprocess
import tarfile
import zipfile


ROOT = "FTTH_Workbench_V2"
ARCHIVE = "FTTH_Workbench_Offline.zip"
APP_FILES = {".nojekyll", "README.md", "index.html", "sw.js"}
TEXT_DIRECTORIES = {
    "assets": {".js", ".css"},
    "data": {".js"},
    "documentation": {".md"},
    "tests": {".cjs"},
}
EXPORTS = {"Screen-Registry.tsv", "Unresolved-Controls.tsv", "Visual-Review.tsv"}


def digest(data):
    return hashlib.sha256(data).hexdigest()


def app_path(name):
    path = PurePosixPath(name)
    if name != path.as_posix() or path.is_absolute() or ".." in path.parts:
        return False
    return name in APP_FILES or (
        len(path.parts) == 2 and path.suffix in TEXT_DIRECTORIES.get(path.parts[0], set())
    )


def build(commit, out):
    resolved = subprocess.check_output(["git", "rev-parse", "HEAD"]).decode().strip()
    if resolved != commit or subprocess.check_output(["git", "status", "--porcelain"]):
        raise SystemExit("Packaging requires a clean checkout of the requested commit")
    generated = out / "audit"
    subprocess.run(
        ["node", "scripts/source-audit.cjs", "--check", f"--exports={generated}"], check=True
    )
    files = {}
    snapshot = subprocess.check_output(["git", "archive", commit])
    with tarfile.open(fileobj=io.BytesIO(snapshot)) as archive:
        for entry in archive:
            if not entry.isdir() and app_path(entry.name):
                if not entry.isfile():
                    raise ValueError(f"Unsupported entry: {entry.name}")
                files[entry.name] = archive.extractfile(entry).read()
    for name in EXPORTS:
        files[f"documentation/{name}"] = (generated / name).read_bytes()
    for data in files.values():
        if "\x00" in data.decode("utf-8"):
            raise ValueError("Binary content in the public package")
    manifest = {"commit": commit, "files": {name: digest(data) for name, data in sorted(files.items())}}
    files["build-manifest.json"] = (json.dumps(manifest, indent=2) + "\n").encode()
    path = out / ARCHIVE
    with zipfile.ZipFile(path, "w") as archive:
        for name, data in sorted(files.items()):
            entry = zipfile.ZipInfo(f"{ROOT}/{name}")
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            archive.writestr(entry, data)
    (out / f"{ARCHIVE}.sha256").write_text(f"{digest(path.read_bytes())}  {ARCHIVE}\n", encoding="ascii")
    verify(commit, out)


def verify(commit, out, unpack=None):
    path = out / ARCHIVE
    expected = (out / f"{ARCHIVE}.sha256").read_text(encoding="ascii").split()[0]
    if digest(path.read_bytes()) != expected:
        raise ValueError("Offline ZIP SHA-256 mismatch")
    prefix = ROOT + "/"
    with zipfile.ZipFile(path) as archive:
        manifest_path = prefix + "build-manifest.json"
        manifest = json.loads(archive.read(manifest_path))
        expected_names = {prefix + name for name in manifest["files"]} | {manifest_path}
        names = archive.namelist()
        required_names = APP_FILES | {f"documentation/{name}" for name in EXPORTS}
        if not required_names <= set(manifest["files"]):
            raise ValueError("ZIP omits required Workbench or audit files")
        if manifest["commit"] != commit or len(names) != len(expected_names) or set(names) != expected_names:
            raise ValueError("ZIP contents do not match the requested commit manifest")
        for name, sha in manifest["files"].items():
            if not app_path(name) and name not in {f"documentation/{export}" for export in EXPORTS}:
                raise ValueError(f"Unexpected archive path: {name}")
            if digest(archive.read(prefix + name)) != sha:
                raise ValueError(f"File digest mismatch: {name}")
        if unpack:
            archive.extractall(unpack)
    print(f"Verified {path.name}: {expected} (commit {commit})")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("action", choices=["build", "verify"])
    parser.add_argument("commit")
    parser.add_argument("output", type=Path)
    parser.add_argument("--extract", type=Path)
    args = parser.parse_args()
    if not re.fullmatch(r"[a-f\d]{40}", args.commit):
        parser.error("commit must be a full SHA")
    output = args.output.resolve()
    output.mkdir(parents=True, exist_ok=True)
    if args.action == "build":
        build(args.commit, output)
    else:
        verify(args.commit, output, args.extract)
