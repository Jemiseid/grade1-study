(function (global) {
  'use strict';

  var DB_NAME = 'Grade1StudyVaultDB';
  var DB_VERSION = 1;
  var STORES = ['pdfs', 'images', 'customItems'];

  var dbPromise = null;

  function openDb() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise(function (resolve, reject) {
      if (!global.indexedDB) {
        reject(new Error('IndexedDB በዚህ ብራውዘር ውስጥ አይደገፍም።'));
        return;
      }
      var req = global.indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = function (ev) {
        var db = ev.target.result;
        STORES.forEach(function (name) {
          if (!db.objectStoreNames.contains(name)) {
            db.createObjectStore(name, { keyPath: 'id' });
          }
        });
      };
      req.onsuccess = function (ev) {
        resolve(ev.target.result);
      };
      req.onerror = function (ev) {
        dbPromise = null;
        reject(ev.target.error || new Error('IndexedDB መክፈት አልተቻለም።'));
      };
    });
    return dbPromise;
  }

  function withStore(storeName, mode, runner) {
    return openDb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(storeName, mode);
        var store = tx.objectStore(storeName);
        var req;
        try {
          req = runner(store);
        } catch (err) {
          reject(err);
          return;
        }
        if (req && typeof req.onsuccess !== 'undefined') {
          req.onsuccess = function (e) { resolve(e.target.result); };
          req.onerror = function (e) { reject(e.target.error); };
        } else {
          tx.oncomplete = function () { resolve(true); };
          tx.onerror = function (e) { reject(e.target.error); };
        }
      });
    });
  }

  function getAll(storeName) {
    return withStore(storeName, 'readonly', function (store) {
      return store.getAll();
    }).then(function (items) {
      return (items || []).sort(function (a, b) {
        return (b.createdAt || 0) - (a.createdAt || 0);
      });
    });
  }

  function getOne(storeName, id) {
    return withStore(storeName, 'readonly', function (store) {
      return store.get(id);
    });
  }

  function putOne(storeName, item) {
    return withStore(storeName, 'readwrite', function (store) {
      return store.put(item);
    }).then(function () {
      return item;
    });
  }

  function deleteOne(storeName, id) {
    return withStore(storeName, 'readwrite', function (store) {
      return store.delete(id);
    });
  }

  function blobToDataUrl(blob) {
    return new Promise(function (resolve, reject) {
      if (!blob) { resolve(null); return; }
      var reader = new FileReader();
      reader.onload = function () { resolve(reader.result); };
      reader.onerror = function (e) { reject(e); };
      reader.readAsDataURL(blob);
    });
  }

  function dataUrlToBlob(dataUrl, fallbackType) {
    if (!dataUrl || typeof dataUrl !== 'string') return null;
    var parts = dataUrl.split(',');
    if (parts.length < 2) return null;
    var mimeMatch = parts[0].match(/:(.*?);/);
    var mime = mimeMatch ? mimeMatch[1] : (fallbackType || 'application/octet-stream');
    var bin = global.atob(parts[1]);
    var len = bin.length;
    var bytes = new Uint8Array(len);
    for (var i = 0; i < len; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return new Blob([bytes], { type: mime });
  }

  function exportVaultAsJson() {
    return Promise.all([getAll('pdfs'), getAll('images'), getAll('customItems')]).then(function (res) {
      var pdfs = res[0];
      var images = res[1];
      var customItems = res[2];

      var pdfTasks = pdfs.map(function (p) {
        return blobToDataUrl(p.blob).then(function (dataUrl) {
          var copy = Object.assign({}, p);
          delete copy.blob;
          copy.dataUrl = dataUrl;
          return copy;
        });
      });

      var imgTasks = images.map(function (im) {
        return blobToDataUrl(im.blob).then(function (dataUrl) {
          var copy = Object.assign({}, im);
          delete copy.blob;
          copy.dataUrl = dataUrl;
          return copy;
        });
      });

      return Promise.all([Promise.all(pdfTasks), Promise.all(imgTasks)]).then(function (encoded) {
        return {
          pdfs: encoded[0],
          images: encoded[1],
          customItems: customItems
        };
      });
    });
  }

  function importVaultFromJson(vault) {
    if (!vault || typeof vault !== 'object') return Promise.resolve({ pdfs: 0, images: 0, customItems: 0 });
    var pdfs = Array.isArray(vault.pdfs) ? vault.pdfs : [];
    var images = Array.isArray(vault.images) ? vault.images : [];
    var customItems = Array.isArray(vault.customItems) ? vault.customItems : [];

    var tasks = [];
    pdfs.forEach(function (p) {
      if (!p || !p.id) return;
      var rec = Object.assign({}, p);
      if (rec.dataUrl) {
        rec.blob = dataUrlToBlob(rec.dataUrl, rec.mimeType || 'application/pdf');
        delete rec.dataUrl;
      }
      tasks.push(putOne('pdfs', rec));
    });
    images.forEach(function (im) {
      if (!im || !im.id) return;
      var rec = Object.assign({}, im);
      if (rec.dataUrl) {
        rec.blob = dataUrlToBlob(rec.dataUrl, rec.mimeType || 'image/png');
        delete rec.dataUrl;
      }
      tasks.push(putOne('images', rec));
    });
    customItems.forEach(function (ci) {
      if (!ci || !ci.id) return;
      tasks.push(putOne('customItems', ci));
    });

    return Promise.all(tasks).then(function () {
      return { pdfs: pdfs.length, images: images.length, customItems: customItems.length };
    });
  }

  function generateId(prefix) {
    return (prefix || 'item') + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
  }

  global.Grade1VaultDB = {
    openDb: openDb,
    generateId: generateId,
    putPdf: function (item) { return putOne('pdfs', item); },
    getAllPdfs: function () { return getAll('pdfs'); },
    getPdf: function (id) { return getOne('pdfs', id); },
    deletePdf: function (id) { return deleteOne('pdfs', id); },
    putImage: function (item) { return putOne('images', item); },
    getAllImages: function () { return getAll('images'); },
    getImage: function (id) { return getOne('images', id); },
    deleteImage: function (id) { return deleteOne('images', id); },
    putCustomItem: function (item) { return putOne('customItems', item); },
    getAllCustomItems: function () { return getAll('customItems'); },
    getCustomItem: function (id) { return getOne('customItems', id); },
    deleteCustomItem: function (id) { return deleteOne('customItems', id); },
    exportVaultAsJson: exportVaultAsJson,
    importVaultFromJson: importVaultFromJson
  };
})(window);
