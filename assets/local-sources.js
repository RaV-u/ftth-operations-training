"use strict";

window.FtthLocalSources = (() => {
  const records = new Map();
  const mediaTypes = {
    pdf: "application/pdf", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp",
    mp4: "video/mp4", webm: "video/webm", mkv: "video/x-matroska"
  };
  const suffix = name => name.toLowerCase().split(".").at(-1);
  const typeFor = name => mediaTypes[suffix(name)] || "";
  let connection;

  function open() {
    if (!connection) connection = new Promise((resolve, reject) => {
      if (typeof indexedDB === "undefined") return reject(new Error("Local file storage unavailable"));
      const request = indexedDB.open("ftth-workbench-local-sources", 1);
      request.onupgradeneeded = () => request.result.createObjectStore("links", { keyPath: "id" });
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
      request.onblocked = () => reject(new Error("Local file storage blocked"));
    });
    return connection;
  }

  async function transaction(mode, action) {
    const db = await open();
    return new Promise((resolve, reject) => {
      const txn = db.transaction("links", mode);
      const request = action(txn.objectStore("links"));
      txn.oncomplete = () => resolve(request.result);
      txn.onabort = () => reject(txn.error || request.error);
    });
  }

  const ready = transaction("readonly", store => store.getAll()).then(saved => {
    for (const item of saved) records.set(item.id, item);
  }).catch(() => {});

  async function add(screen, file, position, control) {
    await ready;
    const id = JSON.stringify(control ? [screen, file.name, control] : [screen, file.name]);
    const record = { id, screen, control, file, name: file.name, ...position, saved: true };
    try {
      await transaction("readwrite", store => store.put(record));
    } catch {
      record.saved = false;
    }
    records.set(id, record);
    return record.saved;
  }

  async function unlink(id) {
    await ready;
    const item = records.get(id);
    if (!item) return false;
    if (item.saved) {
      try {
        await transaction("readwrite", store => store.delete(id));
      } catch {
        return false;
      }
    }
    records.delete(id);
    return true;
  }

  return { ready, suffix, typeFor, add, unlink, get: id => records.get(id), entries: () => [...records.values()] };
})();
