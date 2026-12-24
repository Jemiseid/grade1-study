(function (global) {
  'use strict';

  var USERS_KEY = 'grade3_users_v1';
  var SESSION_KEY = 'grade3_session_v1';
  var USER_DATA_PREFIX = 'grade3_userdata_v1_';
  var LEGACY_PROGRESS_KEY = 'grade3_study_progress_v1';
  var LEGACY_PREFS_KEY = 'grade3_prefs_v1';

  function safeRead(key, fallback) {
    try {
      var raw = global.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function safeWrite(key, val) {
    try {
      global.localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch (e) {
      return false;
    }
  }

  // Pure-JS SHA-256 fallback so salted password hashing works 100% on both https:// and file://
  function sha256Fallback(ascii) {
    function rightRotate(value, amount) {
      return (value >>> amount) | (value << (32 - amount));
    }
    var utf8 = unescape(encodeURIComponent(ascii));
    var words = [];
    var i, j;
    var bitLen = utf8.length * 8;
    var hash = [
      0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
      0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19
    ];
    var k = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
    ];

    utf8 += '\x80';
    while ((utf8.length % 64) !== 56) utf8 += '\x00';
    for (i = 0; i < utf8.length; i++) {
      words[i >> 2] |= utf8.charCodeAt(i) << ((3 - (i % 4)) * 8);
    }
    words[words.length] = Math.floor(bitLen / 0x100000000);
    words[words.length] = bitLen & 0xffffffff;

    for (j = 0; j < words.length;) {
      var w = words.slice(j, j += 16);
      var oldHash = hash.slice(0);
      for (i = 0; i < 64; i++) {
        if (i >= 16) {
          var w15 = w[i - 15], w2 = w[i - 2];
          var s0 = rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3);
          var s1 = rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10);
          w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
        }
        var a = hash[0], b = hash[1], c = hash[2], d = hash[3];
        var e = hash[4], f = hash[5], g = hash[6], h = hash[7];
        var S1 = rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25);
        var ch = (e & f) ^ (~e & g);
        var temp1 = (h + S1 + ch + k[i] + w[i]) | 0;
        var S0 = rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22);
        var maj = (a & b) ^ (a & c) ^ (b & c);
        var temp2 = (S0 + maj) | 0;
        hash = [(temp1 + temp2) | 0, a, b, c, (d + temp1) | 0, e, f, g];
      }
      for (i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }

    var out = '';
    for (i = 0; i < 8; i++) {
      for (j = 3; j >= 0; j--) {
        var bVal = (hash[i] >> (j * 8)) & 255;
        out += (bVal < 16 ? '0' : '') + bVal.toString(16);
      }
    }
    return out;
  }

  function hashPassword(password, salt) {
    var input = salt + '::' + String(password || '');
    if (global.crypto && global.crypto.subtle && typeof TextEncoder !== 'undefined') {
      try {
        var buf = new TextEncoder().encode(input);
        return global.crypto.subtle.digest('SHA-256', buf).then(function (digest) {
          var arr = Array.from(new Uint8Array(digest));
          return arr.map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
        }).catch(function () {
          return sha256Fallback(input);
        });
      } catch (e) {
        return Promise.resolve(sha256Fallback(input));
      }
    }
    return Promise.resolve(sha256Fallback(input));
  }

  function makeSalt() {
    if (global.crypto && global.crypto.getRandomValues) {
      var bytes = new Uint8Array(12);
      global.crypto.getRandomValues(bytes);
      return Array.from(bytes).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
    }
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  }

  function getUsers() {
    var list = safeRead(USERS_KEY, []);
    return Array.isArray(list) ? list : [];
  }

  function saveUsers(list) {
    return safeWrite(USERS_KEY, list);
  }

  function getCurrentUser() {
    var sess = safeRead(SESSION_KEY, null);
    if (!sess || !sess.id) return null;
    if (sess.role === 'guest') return sess;
    var users = getUsers();
    for (var i = 0; i < users.length; i++) {
      if (users[i].id === sess.id) {
        return {
          id: users[i].id,
          fullName: users[i].fullName,
          identifier: users[i].identifier,
          role: users[i].role
        };
      }
    }
    return null;
  }

  function setSession(userObj) {
    if (!userObj) {
      try { global.localStorage.removeItem(SESSION_KEY); } catch (e) {}
      return;
    }
    safeWrite(SESSION_KEY, {
      id: userObj.id,
      fullName: userObj.fullName,
      identifier: userObj.identifier,
      role: userObj.role
    });
  }

  function signUp(params) {
    var fullName = String(params.fullName || '').trim();
    var identifier = String(params.identifier || '').trim();
    var password = String(params.password || '');
    var role = params.role === 'student' ? 'student' : 'parent';

    if (fullName.length < 2) {
      return Promise.reject(new Error('እባክዎ ሙሉ ስምዎን (ቢያንስ 2 ፊደል) ያስገቡ።'));
    }
    if (identifier.length < 3) {
      return Promise.reject(new Error('እባክዎ የተጠቃሚ ስም ወይም ኢሜይል (ቢያንስ 3 ፊደል) ያስገቡ።'));
    }
    if (password.length < 4) {
      return Promise.reject(new Error('የይለፍ ቃል ቢያንስ 4 ቁምፊ መሆን አለበት።'));
    }

    var users = getUsers();
    var normId = identifier.toLowerCase();
    for (var i = 0; i < users.length; i++) {
      if (String(users[i].identifier || '').toLowerCase() === normId) {
        return Promise.reject(new Error('ይህ የተጠቃሚ ስም/ኢሜይል ቀድሞ ተመዝግቧል። እባክዎ ይግቡ ወይም ሌላ ይምረጡ።'));
      }
    }

    var salt = makeSalt();
    return hashPassword(password, salt).then(function (passwordHash) {
      var newUser = {
        id: 'usr-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6),
        fullName: fullName,
        identifier: identifier,
        role: role,
        salt: salt,
        passwordHash: passwordHash,
        createdAt: Date.now()
      };
      users.push(newUser);
      saveUsers(users);
      var publicUser = {
        id: newUser.id,
        fullName: newUser.fullName,
        identifier: newUser.identifier,
        role: newUser.role
      };
      setSession(publicUser);
      return publicUser;
    });
  }

  function login(params) {
    var identifier = String(params.identifier || '').trim().toLowerCase();
    var password = String(params.password || '');
    if (!identifier || !password) {
      return Promise.reject(new Error('እባክዎ የተጠቃሚ ስም/ኢሜይል እና የይለፍ ቃል ያስገቡ።'));
    }
    var users = getUsers();
    var found = null;
    for (var i = 0; i < users.length; i++) {
      if (String(users[i].identifier || '').toLowerCase() === identifier) {
        found = users[i];
        break;
      }
    }
    if (!found) {
      return Promise.reject(new Error('የተጠቃሚ ስም/ኢሜይል ወይም የይለፍ ቃል ትክክል አይደለም።'));
    }
    return hashPassword(password, found.salt).then(function (hash) {
      if (hash !== found.passwordHash) {
        throw new Error('የተጠቃሚ ስም/ኢሜይል ወይም የይለፍ ቃል ትክክል አይደለም።');
      }
      var publicUser = {
        id: found.id,
        fullName: found.fullName,
        identifier: found.identifier,
        role: found.role
      };
      setSession(publicUser);
      return publicUser;
    });
  }

  function loginAsGuest() {
    var guest = {
      id: 'guest',
      fullName: 'እንግዳ ተጠቃሚ',
      identifier: 'guest',
      role: 'guest'
    };
    setSession(guest);
    return guest;
  }

  function logout() {
    setSession(null);
  }

  function getRoleLabel(role) {
    if (role === 'parent') return 'ወላጅ / አስተዳዳሪ';
    if (role === 'student') return 'ተማሪ';
    return 'እንግዳ';
  }

  function getUserData(userId) {
    var uid = userId || 'guest';
    var key = USER_DATA_PREFIX + uid;
    var existing = safeRead(key, null);
    if (existing && typeof existing === 'object') {
      return {
        completed: existing.completed || {},
        examHistory: Array.isArray(existing.examHistory) ? existing.examHistory : [],
        prefs: Object.assign({
          theme: 'light',
          fontSize: 'md',
          answersHidden: true,
          lastView: null
        }, existing.prefs || {})
      };
    }

    // Seed from legacy pre-auth localStorage if this is the first time migrating
    var legacyCompleted = safeRead(LEGACY_PROGRESS_KEY, {});
    var legacyPrefs = safeRead(LEGACY_PREFS_KEY, {});
    var seeded = {
      completed: (uid === 'guest' || Object.keys(legacyCompleted || {}).length > 0) ? (legacyCompleted || {}) : {},
      examHistory: [],
      prefs: Object.assign({
        theme: 'light',
        fontSize: 'md',
        answersHidden: true,
        lastView: null
      }, legacyPrefs || {})
    };
    safeWrite(key, seeded);
    return seeded;
  }

  function saveUserData(userId, data) {
    var uid = userId || 'guest';
    return safeWrite(USER_DATA_PREFIX + uid, data);
  }

  function recordExamScore(userId, entry) {
    var data = getUserData(userId);
    data.examHistory.unshift(Object.assign({
      date: new Date().toISOString()
    }, entry));
    if (data.examHistory.length > 100) {
      data.examHistory = data.examHistory.slice(0, 100);
    }
    saveUserData(userId, data);
    return data.examHistory;
  }

  function exportFullBackup() {
    var user = getCurrentUser();
    var users = getUsers();
    var userDataMap = {};
    users.forEach(function (u) {
      userDataMap[u.id] = getUserData(u.id);
    });
    userDataMap.guest = getUserData('guest');

    var vaultPromise = global.Grade3VaultDB
      ? global.Grade3VaultDB.exportVaultAsJson().catch(function () { return { pdfs: [], images: [], customItems: [] }; })
      : Promise.resolve({ pdfs: [], images: [], customItems: [] });

    return vaultPromise.then(function (vault) {
      return {
        app: 'Grade3CompleteStudyPWA',
        version: 1,
        exportedAt: new Date().toISOString(),
        activeUserId: user ? user.id : null,
        users: users,
        userDataMap: userDataMap,
        vault: vault
      };
    });
  }

  function importFullBackup(backupObj) {
    if (!backupObj || backupObj.app !== 'Grade3CompleteStudyPWA') {
      return Promise.reject(new Error('ትክክለኛ የ3ኛ ክፍል ጥናት መጠባበቂያ (Backup JSON) ፋይል አይደለም።'));
    }
    if (Array.isArray(backupObj.users)) {
      var existing = getUsers();
      var byId = {};
      existing.forEach(function (u) { byId[u.id] = u; });
      backupObj.users.forEach(function (u) { if (u && u.id) byId[u.id] = u; });
      saveUsers(Object.keys(byId).map(function (k) { return byId[k]; }));
    }
    if (backupObj.userDataMap && typeof backupObj.userDataMap === 'object') {
      Object.keys(backupObj.userDataMap).forEach(function (uid) {
        saveUserData(uid, backupObj.userDataMap[uid]);
      });
    }
    if (backupObj.vault && global.Grade3VaultDB) {
      return global.Grade3VaultDB.importVaultFromJson(backupObj.vault).then(function (counts) {
        return {
          usersRestored: (backupObj.users || []).length,
          vault: counts
        };
      });
    }
    return Promise.resolve({
      usersRestored: (backupObj.users || []).length,
      vault: { pdfs: 0, images: 0, customItems: 0 }
    });
  }

  global.Grade3Auth = {
    signUp: signUp,
    login: login,
    loginAsGuest: loginAsGuest,
    logout: logout,
    getCurrentUser: getCurrentUser,
    getUsers: getUsers,
    getRoleLabel: getRoleLabel,
    getUserData: getUserData,
    saveUserData: saveUserData,
    recordExamScore: recordExamScore,
    exportFullBackup: exportFullBackup,
    importFullBackup: importFullBackup,
    hashPassword: hashPassword
  };
})(window);
