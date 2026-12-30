(function (global) {
  'use strict';

  var PROGRESS_KEY = 'grade1_study_progress_v1';
  var PREFS_KEY = 'grade1_prefs_v1';
  // በዴስክቶፕ ላይ የጎን ማውጫው መዘጋቱ በራሱ መሣሪያ ላይ ይቀመጣል (localStorage)።
  var SIDEBAR_COLLAPSED_KEY = 'grade1_sidebar_collapsed_v1';

  var registry = global.GRADE1_APP;
  var quizEngine = global.Grade1Quiz;
  var authApi = global.Grade1Auth;
  var mediaCenter = global.Grade1MediaCenter;
  var escapeHtml = quizEngine.escapeHtml;
  var safeRichHtml = quizEngine.safeRichHtml;
  var deferredInstallPrompt = null;
  var toastTimer = null;

  var state = {
    view: 'dashboard', // 'dashboard' | 'book' | 'chapter' | 'media'
    bookId: null,
    chapterId: null,
    tab: 'part2', // 'part2' (ሙሉ ማብራሪያ) | 'part3' (የምዕራፉ ፈተና)
    user: null,
    completed: {},
    examHistory: [],
    expandedBooks: {},
    answersHidden: true,
    fontSize: 'md',
    theme: 'dark',
    lastView: null,
    sidebarCollapsed: false
  };

  function showToast(message) {
    var el = document.getElementById('toast-banner');
    if (!el) return;
    el.textContent = message;
    el.classList.add('open');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('open');
    }, 3200);
  }

  function loadUserScopedState() {
    var uid = state.user ? state.user.id : 'guest';
    var data = authApi ? authApi.getUserData(uid) : null;
    if (data) {
      state.completed = data.completed || {};
      state.examHistory = Array.isArray(data.examHistory) ? data.examHistory : [];
      var p = data.prefs || {};
      state.answersHidden = typeof p.answersHidden === 'boolean' ? p.answersHidden : true;
      state.fontSize = (p.fontSize === 'sm' || p.fontSize === 'md' || p.fontSize === 'lg') ? p.fontSize : 'md';
      state.theme = p.theme === 'light' ? 'light' : 'dark';
      state.lastView = (p.lastView && p.lastView.bookId) ? p.lastView : null;
    }

    if (registry.books.length > 0 && Object.keys(state.expandedBooks).length === 0) {
      state.expandedBooks[registry.books[0].id] = true;
    }
  }

  function persistUserState() {
    if (!authApi) return;
    var uid = state.user ? state.user.id : 'guest';
    authApi.saveUserData(uid, {
      completed: state.completed,
      examHistory: state.examHistory,
      prefs: {
        answersHidden: state.answersHidden,
        fontSize: state.fontSize,
        theme: state.theme,
        lastView: state.lastView
      }
    });
  }

  function savePrefs() {
    persistUserState();
  }

  function saveProgress() {
    persistUserState();
  }

  function applyTheme() {
    var isDark = state.theme === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    var metaTheme = document.getElementById('meta-theme-color');
    if (metaTheme) metaTheme.setAttribute('content', isDark ? '#071613' : '#0f6b5e');
    var btn = document.getElementById('theme-toggle-btn');
    if (btn) {
      btn.textContent = isDark ? '☀️' : '🌙';
      btn.title = isDark ? 'ወደ የቀን ገጽታ ቀይር' : 'ወደ የሌሊት ገጽታ ቀይር';
    }
    var mBtn = document.getElementById('mnav-theme-btn');
    if (mBtn) {
      var ico = mBtn.querySelector('.mnav-ico');
      if (ico) ico.textContent = isDark ? '☀️' : '🌙';
    }
  }

  function updateUserHeader() {
    var wrap = document.getElementById('user-chip-wrap');
    var nameEl = document.getElementById('user-chip-name');
    var roleEl = document.getElementById('user-chip-role');
    if (!wrap) return;
    if (!state.user) {
      wrap.style.display = 'none';
      return;
    }
    wrap.style.display = 'inline-flex';
    if (nameEl) nameEl.textContent = state.user.fullName;
    if (roleEl && authApi) roleEl.textContent = authApi.getRoleLabel(state.user.role);
  }

  function updateMobileBottomNav() {
    document.querySelectorAll('#mobile-bottom-nav [data-mnav]').forEach(function (btn) {
      var target = btn.getAttribute('data-mnav');
      var active = (target === 'home' && state.view === 'dashboard') ||
                   (target === 'media' && state.view === 'media') ||
                   (target === 'books' && (state.view === 'book' || state.view === 'chapter'));
      btn.classList.toggle('active', active);
    });
  }

  function countCoreTotals() {
    var total = 0;
    var done = 0;
    registry.getAllBooks().forEach(function (book) {
      (book.chapters || []).forEach(function (ch) {
        total += 1;
        if (state.completed[ch.id]) done += 1;
      });
    });
    return { total: total, done: done };
  }

  function countBookProgress(book) {
    var total = (book.chapters || []).length;
    var done = 0;
    (book.chapters || []).forEach(function (ch) {
      if (state.completed[ch.id]) done += 1;
    });
    return { total: total, done: done };
  }
  // Sequential tick progress: a chapter can only be ticked after all previous chapters in the same subject are complete.
  function getChapterIndex(book, chapterId) {
    if (!book || !book.chapters) return -1;
    for (var i = 0; i < book.chapters.length; i++) {
      if (book.chapters[i].id === chapterId) return i;
    }
    return -1;
  }

  function isChapterUnlocked(book, chapterId) {
    if (!book || !book.chapters) return false;
    var idx = getChapterIndex(book, chapterId);
    if (idx <= 0) return true;
    for (var i = 0; i < idx; i++) {
      if (!state.completed[book.chapters[i].id]) return false;
    }
    return true;
  }

  function getNextIncompleteChapter(book) {
    if (!book || !book.chapters) return null;
    for (var i = 0; i < book.chapters.length; i++) {
      if (!state.completed[book.chapters[i].id]) return book.chapters[i];
    }
    return null;
  }

  function markChapterComplete(book, chapter, value) {
    if (!book || !chapter) return false;
    if (value) {
      if (!isChapterUnlocked(book, chapter.id)) {
        showToast('🔒 በቅደም ተከተል፦ መጀመሪያ ቀዳሚ ምዕራፎችን አጠናቅቅ።');
        return false;
      }
      state.completed[chapter.id] = true;
    } else {
      var idx = getChapterIndex(book, chapter.id);
      (book.chapters || []).forEach(function (ch, i) {
        if (i >= idx) delete state.completed[ch.id];
      });
    }
    saveProgress();
    return true;
  }

  function buildProgressReportHtml() {
    var totals = countCoreTotals();
    var pct = totals.total > 0 ? Math.round((totals.done / totals.total) * 100) : 0;
    var rows = [];
    registry.books.forEach(function (book, idx) {
      var prog = countBookProgress(book);
      var allDone = prog.total > 0 && prog.done === prog.total;
      var next = getNextIncompleteChapter(book);
      var rowPct = prog.total > 0 ? Math.round((prog.done / prog.total) * 100) : 0;
      var statusHtml = allDone
        ? '<span class="progress-report-done">✓ ተጠናቋል</span>'
        : '<span class="progress-report-next">' + (prog.done > 0 ? 'ቀጣይ፦ ' : 'እዚህ ጀምር፦ ') + escapeHtml(next ? next.title : '') + '</span>';
      rows.push(
        '<button type="button" class="progress-report-row" data-open-book="' + escapeHtml(book.id) + '">' +
          '<span class="progress-report-num">' + (idx + 1) + '</span>' +
          '<span class="progress-report-icon">' + escapeHtml(book.icon || '📘') + '</span>' +
          '<span class="progress-report-main">' +
            '<span class="progress-report-title">' + escapeHtml(book.title) + '</span>' +
            '<span class="progress-report-bar"><span style="width:' + rowPct + '%;"></span></span>' +
            statusHtml +
          '</span>' +
          '<span class="progress-report-count">' + prog.done + '/' + prog.total + '</span>' +
        '</button>'
      );
    });
    return (
      '<section class="progress-report-card">' +
        '<div class="progress-report-head">' +
          '<h2>📈 የእድገት ሪፖርት — በቅደም ተከተል</h2>' +
          '<span class="progress-report-total">' + totals.done + ' / ' + totals.total + ' (' + pct + '%)</span>' +
        '</div>' +
        rows.join('') +
        '<p class="progress-report-note">በየትምህርቱ ውስጥ ምዕራፎቹን በተራ ጀምሮ አጠናቅቅ፤ የምዕራፉ ፈተና ከ75% በላይ ስታርም ምዕራፉ በራሱ ✓ ይምረቃል።</p>' +
      '</section>'
    );
  }


  function applyFontSize() {
    document.documentElement.setAttribute('data-font-size', state.fontSize);
    document.querySelectorAll('[data-font-opt]').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-font-opt') === state.fontSize);
    });
  }

  function updateParentToggleBtn() {
    var btn = document.getElementById('parent-toggle-btn');
    if (!btn) return;
    if (state.answersHidden) {
      btn.classList.remove('active-parent-hide');
      btn.innerHTML = '👁️ <span class="tool-btn-label">መልሶችን አሳይ</span>';
      btn.title = 'መልሶች ተደብቀዋል — ለማሳየት ይጫኑ';
    } else {
      btn.classList.add('active-parent-hide');
      btn.innerHTML = '🙈 <span class="tool-btn-label">መልሶችን ደብቅ</span>';
      btn.title = 'መልሶች እየታዩ ነው — ወላጅ በቃል ሲጠይቅ ለመደበቅ ይጫኑ';
    }
  }

  function isDesktopLayout() {
    return global.matchMedia
      ? global.matchMedia('(min-width: 901px)').matches
      : global.innerWidth > 900;
  }

  function readSidebarCollapsedPref() {
    try {
      return global.localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === '1';
    } catch (e) {
      return false;
    }
  }

  function writeSidebarCollapsedPref(collapsed) {
    try {
      global.localStorage.setItem(SIDEBAR_COLLAPSED_KEY, collapsed ? '1' : '0');
    } catch (e) {
      // localStorage ካልተፈቀደ ዝም ብሎ ይቀጥላል (ማስታወሻ ብቻ)
    }
  }

  function applySidebarCollapsed() {
    var shell = document.querySelector('.app-shell');
    if (shell) shell.classList.toggle('sidebar-collapsed', !!state.sidebarCollapsed);

    var label = state.sidebarCollapsed ? 'የጎን ማውጫ ክፈት' : 'የጎን ማውጫ ደብቅ';
    var hint = state.sidebarCollapsed ? 'የጎን ማውጫ ክፈት (የ «[» ፊደል)' : 'የጎን ማውጫ ደብቅ (የ «[» ፊደል)';

    var topBtn = document.getElementById('desktop-sidebar-toggle-btn');
    if (topBtn) {
      topBtn.textContent = state.sidebarCollapsed ? '☰' : '◀';
      topBtn.setAttribute('aria-expanded', state.sidebarCollapsed ? 'false' : 'true');
      topBtn.setAttribute('aria-label', label);
      topBtn.title = hint;
    }

    var edgeBtn = document.getElementById('sidebar-edge-toggle');
    if (edgeBtn) {
      edgeBtn.textContent = state.sidebarCollapsed ? '▶' : '◀';
      edgeBtn.setAttribute('aria-expanded', state.sidebarCollapsed ? 'false' : 'true');
      edgeBtn.setAttribute('aria-label', label);
      edgeBtn.title = hint;
    }
  }

  function setSidebarCollapsed(collapsed) {
    state.sidebarCollapsed = !!collapsed;
    writeSidebarCollapsedPref(state.sidebarCollapsed);
    applySidebarCollapsed();
  }

  function toggleSidebarCollapsed() {
    setSidebarCollapsed(!state.sidebarCollapsed);
  }

  function toggleMobileDrawer(forceOpen) {
    var sidebar = document.getElementById('sidebar');
    var backdrop = document.getElementById('mobile-backdrop');
    if (!sidebar || !backdrop) return;
    var open = typeof forceOpen === 'boolean' ? forceOpen : !sidebar.classList.contains('open');
    sidebar.classList.toggle('open', open);
    backdrop.classList.toggle('open', open);
  }

  function renderSidebar() {
    var nav = document.getElementById('sidebar-nav');
    var progressBox = document.getElementById('sidebar-progress');
    if (!nav) return;

    var totals = countCoreTotals();
    var pct = totals.total > 0 ? Math.round((totals.done / totals.total) * 100) : 0;
    if (progressBox) {
      progressBox.innerHTML =
        '<div class="progress-meta">' +
          '<span>ጠቅላላ እድገት</span>' +
          '<span>' + totals.done + ' / ' + totals.total + ' ምዕራፎች (' + pct + '%)</span>' +
        '</div>' +
        '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%;"></div></div>';
    }

    var html = [];
    html.push(
      '<button type="button" class="nav-home-btn' + (state.view === 'dashboard' ? ' active' : '') + '" data-nav-home="1">' +
        '🏠 ዋና መነሻ (ሁሉም መጽሐፍት)' +
      '</button>'
    );
    html.push(
      '<button type="button" class="nav-home-btn' + (state.view === 'media' ? ' active' : '') + '" data-nav-media="1">' +
        '📂 የእኔ ፋይሎች እና ፈተና መጨመሪያ' +
      '</button>'
    );

    function buildBookGroup(book) {
      var prog = countBookProgress(book);
      var isExpanded = !!state.expandedBooks[book.id] || state.bookId === book.id;
      var allDone = prog.total > 0 && prog.done === prog.total;
      var out = [];

      out.push('<div class="book-group">');
      out.push(
        '<button type="button" class="book-accordion-btn" aria-expanded="' + (isExpanded ? 'true' : 'false') + '" data-toggle-book="' + escapeHtml(book.id) + '">' +
          '<span class="book-btn-left">' +
            '<span class="book-color-dot" style="background:' + escapeHtml(book.color || '#0f6b5e') + ';"></span>' +
            '<span class="book-btn-title">' + escapeHtml(book.icon || '📘') + ' ' + escapeHtml(book.title) + '</span>' +
          '</span>' +
          '<span class="book-btn-right">' +
            '<span class="book-count-pill' + (allDone ? ' all-done' : '') + '">' + prog.done + '/' + prog.total + '</span>' +
            '<span class="chevron">▶</span>' +
          '</span>' +
        '</button>'
      );

      out.push('<ul class="chapter-list' + (isExpanded ? ' open' : '') + '">');
      (book.chapters || []).forEach(function (ch) {
        var isCurrent = state.view === 'chapter' && state.bookId === book.id && state.chapterId === ch.id;
        var isDone = !!state.completed[ch.id];
        var isUnlocked = isChapterUnlocked(book, ch.id);
        var isReady = ch.status === 'ready';
        out.push(
          '<li>' +
            '<button type="button" class="chapter-nav-btn' + (isCurrent ? ' active' : '') + '" data-open-chapter="' + escapeHtml(book.id + '|' + ch.id) + '">' +
              '<span>' + escapeHtml(ch.title) + '</span>' +
              '<span class="chapter-status-marks">' +
                (isDone ? '<span class="done-badge" title="የተጠና ምዕራፍ">✓</span>' : (!isUnlocked ? '<span class="lock-badge" title="በቅደም ተከተል፦ ቀዳሚ ምዕራፎችን አጠናቅቅ">🔒</span>' : '')) +
                '<span class="toc-dot' + (isReady ? ' ready' : '') + '" title="' + (isReady ? 'ሙሉ ይዘት ዝግጁ' : 'ማውጫ ተዘጋጅቷል') + '"></span>' +
              '</span>' +
            '</button>' +
          '</li>'
        );
      });
      out.push('</ul>');
      out.push('</div>');
      return out.join('');
    }

    html.push('<div class="nav-section-label">ዋና የ1ኛ ክፍል መጽሐፍት (' + registry.books.length + ')</div>');
    registry.books.forEach(function (book) {
      html.push(buildBookGroup(book));
    });

    if (registry.bonusBooks.length > 0) {
      html.push('<div class="nav-section-label">ተጨማሪ ትምህርቶች (' + registry.bonusBooks.length + ')</div>');
      registry.bonusBooks.forEach(function (book) {
        html.push(buildBookGroup(book));
      });
    }

    nav.innerHTML = html.join('');

    nav.querySelectorAll('[data-nav-home]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        navigateToDashboard();
        toggleMobileDrawer(false);
      });
    });

    nav.querySelectorAll('[data-nav-media]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        navigateToMedia('pdfs');
        toggleMobileDrawer(false);
      });
    });

    nav.querySelectorAll('[data-toggle-book]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var bid = btn.getAttribute('data-toggle-book');
        state.expandedBooks[bid] = !state.expandedBooks[bid];
        renderSidebar();
      });
    });

    nav.querySelectorAll('[data-open-chapter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var parts = btn.getAttribute('data-open-chapter').split('|');
        navigateToChapter(parts[0], parts[1], 'part2');
        toggleMobileDrawer(false);
      });
    });
  }

  function navigateToDashboard() {
    state.view = 'dashboard';
    state.bookId = null;
    state.chapterId = null;
    renderAll();
    global.scrollTo(0, 0);
  }

  function navigateToMedia(subTab) {
    state.view = 'media';
    state.bookId = null;
    state.chapterId = null;
    if (mediaCenter && subTab) mediaCenter.setSubTab(subTab);
    renderAll();
    global.scrollTo(0, 0);
  }

  function navigateToBook(bookId) {
    state.view = 'book';
    state.bookId = bookId;
    state.chapterId = null;
    state.expandedBooks[bookId] = true;
    renderAll();
    global.scrollTo(0, 0);
  }

  function navigateToChapter(bookId, chapterId, tab) {
    state.view = 'chapter';
    state.bookId = bookId;
    state.chapterId = chapterId;
    state.tab = (tab === 'part3') ? 'part3' : 'part2';
    state.expandedBooks[bookId] = true;
    state.lastView = { bookId: bookId, chapterId: chapterId, tab: state.tab };
    savePrefs();
    // ምዕራፍ ሲከፈት በዴስክቶፕ ላይ የጎን ማውጫው በራሱ ይታጠፋል — ንባቡ ሰፊ ይሆናል።
    if (isDesktopLayout() && !state.sidebarCollapsed) {
      state.sidebarCollapsed = true;
      writeSidebarCollapsedPref(true);
    }
    renderAll();
    global.scrollTo(0, 0);
  }

  function renderDashboard(main) {
    var totals = countCoreTotals();
    var pct = totals.total > 0 ? Math.round((totals.done / totals.total) * 100) : 0;
    var resumeBtn = '';
    if (state.lastView && registry.getChapterById(state.lastView.bookId, state.lastView.chapterId)) {
      var lb = registry.getBookById(state.lastView.bookId);
      var lc = registry.getChapterById(state.lastView.bookId, state.lastView.chapterId);
      resumeBtn =
        '<button type="button" class="hero-btn solid" data-resume-last="1">' +
          '▶️ ካቆሙበት ይቀጥሉ፡ ' + escapeHtml(lb.title) + ' — ' + escapeHtml(lc.title) +
        '</button>';
    }

    var html = [];
    var greeting = state.user ? ('ሰላም ' + escapeHtml(state.user.fullName) + ' — ') : '';
    html.push(
      '<section class="hero-banner">' +
        '<div class="hero-brand-line"><span class="hero-monogram">ዑ</span><span>ዑበይዳ ሐሰን ኢብራሂም</span></div>' +
        '<h1>የዑበይዳ ሐሰን ኢብራሂም የ1ኛ ክፍል ጥናትና ፈተና</h1>' +
        '<p class="hero-tagline">የ1ኛ ክፍል ሙሉ የጥናትና የፈተና መድረክ • ' + registry.books.length + ' ትምህርቶች • ' + totals.total + ' ምዕራፎች • ያለ ኢንተርኔት</p>' +
        '<p>' + greeting + 'ያለ ኢንተርኔት በስልክም ሆነ በኮምፒውተር የሚሠራ፣ ወላጅ ልጁን በቀላሉ የሚያስጠናበትና እንደ መጽሐፍ የሚታተም ሙሉ የ' + registry.books.length + ' ትምህርቶች (' + totals.total + ' ምዕራፎች) የጥናት መድረክ። ' +
        'እስካሁን <strong>' + totals.done + ' / ' + totals.total + '</strong> ምዕራፎች (' + pct + '%) ተጠንተዋል።</p>' +
        '<div class="hero-actions">' +
          resumeBtn +
          '<button type="button" class="hero-btn" data-open-media="pdfs">📂 የእኔ ፋይሎች (PDF / ፎቶ)</button>' +
          '<button type="button" class="hero-btn" data-open-media="exams">📝 አዲስ ፈተና ፍጠር</button>' +
        '</div>' +
      '</section>'
    );

    html.push(buildProgressReportHtml());

    function buildBookCard(book, isBonus) {
      var prog = countBookProgress(book);
      var readyCount = (book.chapters || []).filter(function (c) { return c.status === 'ready'; }).length;
      var badgeHtml = readyCount === prog.total && prog.total > 0
        ? '<span class="status-badge ready">' + readyCount + '/' + prog.total + ' ምዕራፎች ዝግጁ ✓</span>'
        : readyCount > 0
          ? '<span class="status-badge ready">' + readyCount + '/' + prog.total + ' ምዕራፎች ዝግጁ</span>'
          : isBonus
            ? '<span class="status-badge bonus">በኋላ የሚጨመር</span>'
            : '<span class="status-badge">ማውጫ ተዘጋጅቷል</span>';

      return (
        '<article class="book-card" style="border-top-color:' + escapeHtml(book.color || '#0f6b5e') + ';">' +
          '<div>' +
            '<div class="book-card-top">' +
              '<span class="book-icon-box">' + escapeHtml(book.icon || '📘') + '</span>' +
              badgeHtml +
            '</div>' +
            '<h3 style="margin-top:10px;">' + escapeHtml(book.title) + '</h3>' +
            '<div class="book-card-sub">' + escapeHtml(book.subtitle || '') + '</div>' +
            '<div class="book-card-stats">' +
              'ምዕራፎች፡ <strong>' + prog.total + '</strong> | የተጠኑ፡ <strong>' + prog.done + '/' + prog.total + '</strong>' +
            '</div>' +
          '</div>' +
          '<div class="book-card-footer">' +
            '<span style="font-size:0.8rem;color:var(--ink-muted);">' + escapeHtml(book.totalPages ? book.totalPages + ' ገጾች' : '') + '</span>' +
            '<button type="button" class="tool-btn primary" data-open-book="' + escapeHtml(book.id) + '">መጽሐፉን ክፈት →</button>' +
          '</div>' +
        '</article>'
      );
    }

    html.push('<h2 class="section-heading">📚 ዋና የ1ኛ ክፍል መማሪያ መጽሐፍት (' + registry.books.length + ' ትምህርቶች — ' + totals.total + ' ምዕራፎች)</h2>');
    html.push('<div class="books-grid">');
    registry.books.forEach(function (b) {
      html.push(buildBookCard(b, false));
    });
    html.push('</div>');

    if (registry.bonusBooks.length > 0) {
      html.push('<h2 class="section-heading" style="margin-top:28px;">✨ ተጨማሪ ትምህርቶች (' + registry.bonusBooks.length + ' መጽሐፍት)</h2>');
      html.push('<div class="books-grid">');
      registry.bonusBooks.forEach(function (b) {
        html.push(buildBookCard(b, true));
      });
      html.push('</div>');
    }

    main.innerHTML = html.join('');

    main.querySelectorAll('[data-open-book]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        navigateToBook(btn.getAttribute('data-open-book'));
      });
    });

    main.querySelectorAll('[data-open-media]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        navigateToMedia(btn.getAttribute('data-open-media'));
      });
    });

    main.querySelectorAll('[data-open-chapter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var parts = btn.getAttribute('data-open-chapter').split('|');
        navigateToChapter(parts[0], parts[1], 'part2');
      });
    });

    var resumeEl = main.querySelector('[data-resume-last]');
    if (resumeEl && state.lastView) {
      resumeEl.addEventListener('click', function () {
        navigateToChapter(state.lastView.bookId, state.lastView.chapterId, state.lastView.tab);
      });
    }
  }

  function renderBookOverview(main, book) {
    var prog = countBookProgress(book);
    var html = [];
    html.push(
      '<div class="book-overview-header" style="border-inline-start-color:' + escapeHtml(book.color || '#0f6b5e') + ';">' +
        '<div class="breadcrumb">' +
          '<button type="button" data-nav-home="1">🏠 ዋና መነሻ</button>' +
          '<span>/</span>' +
          '<span>' + escapeHtml(book.title) + '</span>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">' +
          '<div>' +
            '<h1 style="margin-bottom:4px;">' + escapeHtml(book.icon || '📘') + ' ' + escapeHtml(book.title) + '</h1>' +
            '<p style="margin-bottom:0;color:var(--ink-secondary);">' + escapeHtml(book.subtitle || '') +
            (book.sourcePdf ? ' — ምንጭ፡ <code>' + escapeHtml(book.sourcePdf) + '</code>' : '') + '</p>' +
          '</div>' +
          '<span class="status-badge">የተጠኑ፡ ' + prog.done + ' / ' + prog.total + '</span>' +
        '</div>' +
      '</div>'
    );

    html.push('<div class="toc-list-grid">');
    (book.chapters || []).forEach(function (ch) {
      var isDone = !!state.completed[ch.id];
      var isUnlocked = isChapterUnlocked(book, ch.id);
      var subHtml = '';
      if (ch.tocSubtopics && ch.tocSubtopics.length) {
        subHtml = '<ul class="toc-subtopics-ul">' + ch.tocSubtopics.map(function (s) {
          return '<li>' + escapeHtml(s) + '</li>';
        }).join('') + '</ul>';
      }
      html.push(
        '<div class="toc-chapter-card">' +
          '<div class="toc-chapter-head">' +
            '<div>' +
              '<h3>' + escapeHtml(ch.title) + (isDone ? ' <span class="done-badge">✓ ተጠንቷል</span>' : (!isUnlocked ? ' <span class="lock-badge" title="በቅደም ተከተል፦ ቀዳሚ ምዕራፎችን አጠናቅቅ">🔒</span>' : '')) + '</h3>' +
              '<small style="color:var(--ink-muted);">' + escapeHtml(ch.pageRange || '') + '</small>' +
            '</div>' +
            '<button type="button" class="tool-btn primary" data-open-chapter="' + escapeHtml(book.id + '|' + ch.id) + '">ምዕራፉን ክፈት →</button>' +
          '</div>' +
          subHtml +
        '</div>'
      );
    });
    html.push('</div>');

    main.innerHTML = html.join('');
    var homeBtn = main.querySelector('[data-nav-home]');
    if (homeBtn) homeBtn.addEventListener('click', navigateToDashboard);
    main.querySelectorAll('[data-open-chapter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var parts = btn.getAttribute('data-open-chapter').split('|');
        navigateToChapter(parts[0], parts[1], 'part2');
      });
    });
  }

  function renderTocOnlyFallback(book, chapter, tabLabel) {
    var listHtml = '';
    if (chapter.tocSubtopics && chapter.tocSubtopics.length) {
      listHtml =
        '<div style="margin-top:12px;">' +
          '<h3>በመጽሐፉ ማውጫ መሠረት በዚህ ምዕራፍ የሚሸፈኑ ንዑስ ርዕሶች፦</h3>' +
          '<ul style="padding-inline-start:22px;">' +
            chapter.tocSubtopics.map(function (t) { return '<li>' + escapeHtml(t) + '</li>'; }).join('') +
          '</ul>' +
        '</div>';
    }
    return (
      '<div class="study-card">' +
        '<div class="block-callout warning">' +
          '<strong>📘 ይዘቱ በዝግጅት ላይ ነው (' + escapeHtml(tabLabel) + ')</strong>' +
          '<p style="margin:6px 0 0;">ይህ ምዕራፍ ገና ሙሉ ኖትና ፈተና የለውም፤ የማውጫው ንዑስ ርዕሶች ብቻ ታይተዋል። ሙሉውን የመጽሐፉን ጽሑፍ ከ<code>' + escapeHtml(book.sourcePdf || '') + '</code> ገጽ በገጽ እያወጣን ክፍሎቹን (ሙሉ ማብራሪያ እና ፈተና) እንሞላለን።</p>' +
        '</div>' +
        listHtml +
      '</div>'
    );
  }

  function renderBlock(block) {
    if (!block) return '';
    switch (block.type) {
      case 'callout':
        return (
          '<div class="block-callout ' + (block.variant === 'warning' ? 'warning' : '') + '">' +
            (block.title ? '<strong>' + escapeHtml(block.title) + '</strong><br>' : '') +
            '<span>' + safeRichHtml(block.text) + '</span>' +
          '</div>'
        );
      case 'definition':
        return (
          '<div class="block-definition">' +
            '<strong>' + escapeHtml(block.term) + '፡</strong> ' + safeRichHtml(block.text) +
          '</div>'
        );
      case 'list':
        var tag = block.ordered ? 'ol' : 'ul';
        return (
          '<div style="margin-bottom:14px;">' +
            (block.title ? '<h4 style="margin-bottom:6px;">' + escapeHtml(block.title) + '</h4>' : '') +
            '<' + tag + ' style="padding-inline-start:22px;margin-bottom:0;">' +
              (block.items || []).map(function (it) { return '<li>' + safeRichHtml(it) + '</li>'; }).join('') +
            '</' + tag + '>' +
          '</div>'
        );
      case 'bilingualList':
        return (
          '<div style="margin-bottom:14px;">' +
            (block.title ? '<h4 style="margin-bottom:8px;">' + escapeHtml(block.title) + '</h4>' : '') +
            '<div class="bilingual-list">' +
              (block.items || []).map(function (it) {
                return (
                  '<div class="bilingual-row">' +
                    '<div class="bilingual-en">' + safeRichHtml(it.en) + '</div>' +
                    '<div class="bilingual-am">' + safeRichHtml(it.am) + '</div>' +
                  '</div>'
                );
              }).join('') +
            '</div>' +
          '</div>'
        );
      case 'formula':
        return (
          '<div class="block-formula">' +
            (block.title ? '<div style="font-size:0.86rem;color:#5b21b6;margin-bottom:4px;">' + escapeHtml(block.title) + '</div>' : '') +
            '<div class="formula-text">' + safeRichHtml(block.formula) + '</div>' +
          '</div>'
        );
      case 'workedExample':
        return (
          '<div class="block-worked-example">' +
            '<h4 style="color:#4c1d95;margin-bottom:6px;">🧮 ' + escapeHtml(block.title || 'የተሠራ ምሳሌ') + '</h4>' +
            (block.problem ? '<p style="margin-bottom:8px;"><strong>ጥያቄ፡</strong> ' + safeRichHtml(block.problem) + '</p>' : '') +
            (block.steps && block.steps.length
              ? block.steps.map(function (st) { return '<div class="worked-step">' + safeRichHtml(st) + '</div>'; }).join('')
              : '') +
            (block.answer ? '<div class="worked-answer">መልስ፡ ' + safeRichHtml(block.answer) + '</div>' : '') +
          '</div>'
        );
      case 'story':
        return (
          '<div class="block-story">' +
            (block.title ? '<h4 style="margin-bottom:6px;">📖 ' + escapeHtml(block.title) + '</h4>' : '') +
            '<p style="margin-bottom:0;">' + safeRichHtml(block.text) + '</p>' +
          '</div>'
        );
      case 'table':
        return (
          '<div style="margin-bottom:14px;">' +
            (block.title ? '<h4 style="margin-bottom:6px;">' + escapeHtml(block.title) + '</h4>' : '') +
            '<div class="data-table-wrap"><table class="data-table"><thead><tr>' +
              (block.headers || []).map(function (h) { return '<th>' + escapeHtml(h) + '</th>'; }).join('') +
            '</tr></thead><tbody>' +
              (block.rows || []).map(function (row) {
                return '<tr>' + row.map(function (cell) { return '<td>' + safeRichHtml(cell) + '</td>'; }).join('') + '</tr>';
              }).join('') +
            '</tbody></table></div>' +
          '</div>'
        );
      default:
        return '<p>' + safeRichHtml(block.text || '') + '</p>';
    }
  }

  // ⭐ ወሳኝ የፈተና ነጥቦች — ሁልጊዜ በማብራሪያው መጨረሻ (ከማጠቃለያ መልመጃዎች በኋላ) ይታያል።
  function getExamFocus(chapter) {
    if (!chapter) return null;
    if (chapter.examFocus) return chapter.examFocus;
    // የመጫኛ ቅደም ተከተል ቢቀየርም ከማዕከላዊው መዝገብ ያገኘዋል።
    var api = global.GRADE1_EXAM_FOCUS;
    return api && typeof api.get === 'function' ? api.get(chapter.id) : null;
  }

  function renderExamFocus(chapter) {
    var focus = getExamFocus(chapter);
    if (!focus) return '';
    var html = [];

    html.push('<section class="study-card exam-focus-card" id="chapter-exam-focus">');
    html.push(
      '<div class="exam-focus-head">' +
        '<h2>⭐ ለፈተና መያዝ ያለባቸው ወሳኝ ቁልፍ ነጥቦች</h2>' +
        '<p class="exam-focus-lead">የዚህ ምዕራፍ ፈተና ላይ በተደጋጋሚ የሚመጡና ተማሪዎች የሚሳሳቱባቸው ነጥቦች፦ «X አይደለም — ሁልጊዜ Y» የሚሉ ወጥመዶች፣ ትርጓሜዎችና ቀመሮች፣ ወሳኝ ልዩነቶች፣ ምሳሌዎችና የማስታወሻ ዘዴዎች።</p>' +
      '</div>'
    );

    if (focus.traps && focus.traps.length) {
      html.push('<div class="exam-focus-group">');
      html.push('<h3>🪤 የፈተና ወጥመዶች — «X አይደለም፤ ሁልጊዜ Y»</h3>');
      html.push('<ul class="exam-trap-list">');
      focus.traps.forEach(function (t) {
        html.push(
          '<li class="exam-trap-item">' +
            '<div class="trap-row">' +
              '<span class="trap-not">❌ ' + safeRichHtml(t.not || '') + '</span>' +
              '<span class="trap-arrow">→</span>' +
              '<span class="trap-always">✅ ' + safeRichHtml(t.always || '') + '</span>' +
            '</div>' +
            (t.why ? '<div class="trap-why">💡 ' + safeRichHtml(t.why) + '</div>' : '') +
          '</li>'
        );
      });
      html.push('</ul>');
      html.push('</div>');
    }

    if (focus.defs && focus.defs.length) {
      html.push('<div class="exam-focus-group">');
      html.push('<h3>📌 ትርጓሜዎችና ቀመሮች</h3>');
      html.push('<div class="exam-def-list">');
      focus.defs.forEach(function (d) {
        html.push(
          '<div class="exam-def-row">' +
            '<strong class="exam-def-term">' + safeRichHtml(d.term || '') + '፦</strong> ' +
            '<span>' + safeRichHtml(d.meaning || '') + '</span>' +
          '</div>'
        );
      });
      html.push('</div>');
      html.push('</div>');
    }

    if (focus.pairs && focus.pairs.length) {
      html.push('<div class="exam-focus-group">');
      html.push('<h3>⚖️ ወሳኝ ልዩነቶች</h3>');
      html.push('<div class="exam-pair-list">');
      focus.pairs.forEach(function (p) {
        html.push(
          '<div class="exam-pair-row">' +
            '<div class="exam-pair-head">' +
              '<span class="exam-pair-a">' + safeRichHtml(p.a || '') + '</span>' +
              '<span class="exam-pair-vs">≠</span>' +
              '<span class="exam-pair-b">' + safeRichHtml(p.b || '') + '</span>' +
            '</div>' +
            '<div class="exam-pair-rule">' + safeRichHtml(p.rule || '') + '</div>' +
          '</div>'
        );
      });
      html.push('</div>');
      html.push('</div>');
    }

    if (focus.examples && focus.examples.length) {
      html.push('<div class="exam-focus-group">');
      html.push('<h3>🔎 ምሳሌዎች</h3>');
      html.push(
        '<ul class="exam-example-list">' +
          focus.examples.map(function (ex) { return '<li>' + safeRichHtml(ex) + '</li>'; }).join('') +
        '</ul>'
      );
      html.push('</div>');
    }

    if (focus.tips && focus.tips.length) {
      html.push('<div class="exam-focus-group">');
      html.push('<h3>🧠 የማስታወሻ ዘዴዎች</h3>');
      html.push(
        '<ul class="exam-tip-list">' +
          focus.tips.map(function (tip) { return '<li>' + safeRichHtml(tip) + '</li>'; }).join('') +
        '</ul>'
      );
      html.push('</div>');
    }

    html.push('</section>');
    return html.join('');
  }

  function renderPart2(book, chapter) {
    if (!chapter.part2 || chapter.status === 'toc_only') {
      return renderTocOnlyFallback(book, chapter, 'ሙሉ ማብራሪያ');
    }
    var p2 = chapter.part2;
    var html = [];

    (p2.sections || []).forEach(function (sec) {
      html.push('<div class="study-card">');
      if (sec.heading) html.push('<h2>' + escapeHtml(sec.heading) + '</h2>');
      (sec.blocks || []).forEach(function (blk) {
        html.push(renderBlock(blk));
      });
      html.push('</div>');
    });

    if (p2.reviewExercises && p2.reviewExercises.length) {
      html.push('<div class="study-card">');
      html.push('<h2>📝 የመጽሐፉ የምዕራፍ ማጠቃለያ መልመጃዎች</h2>');
      p2.reviewExercises.forEach(function (ex) {
        html.push(
          '<div class="review-ex-item">' +
            '<div><strong>' + safeRichHtml(ex.question) + '</strong></div>' +
            '<div class="review-answer-box' + (state.answersHidden ? ' hidden-by-parent' : '') + '">' +
              (state.answersHidden
                ? '🙈 <em>መልሱ በወላጅ ተደብቋል — ለማየት ከላይ «መልሶችን አሳይ» የሚለውን ይጫኑ</em>'
                : '<strong>መልስ፡</strong> ' + safeRichHtml(ex.answer)) +
            '</div>' +
          '</div>'
        );
      });
      html.push('</div>');
    }

    // ሁልጊዜ በመጨረሻ፦ ⭐ ወሳኝ የፈተና ነጥቦች (ከሙሉ ኖትና ከክለሳ መልመጃዎች በኋላ)
    html.push(renderExamFocus(chapter));

    return html.join('');
  }

  function renderChapterView(main, book, chapter) {
    var isDone = !!state.completed[chapter.id];
    var isUnlocked = isChapterUnlocked(book, chapter.id);
    if (state.tab !== 'part3') state.tab = 'part2';
    var chapters = book.chapters || [];
    var idx = -1;
    for (var i = 0; i < chapters.length; i++) {
      if (chapters[i].id === chapter.id) { idx = i; break; }
    }
    var prevCh = idx > 0 ? chapters[idx - 1] : null;
    var nextCh = idx >= 0 && idx < chapters.length - 1 ? chapters[idx + 1] : null;

    var html = [];
    html.push(
      '<div class="chapter-header-card">' +
        '<div class="breadcrumb">' +
          '<button type="button" data-nav-home="1">🏠 ዋና መነሻ</button>' +
          '<span>/</span>' +
          '<button type="button" data-open-book="' + escapeHtml(book.id) + '">' + escapeHtml(book.title) + '</button>' +
          '<span>/</span>' +
          '<span>' + escapeHtml(chapter.pageRange || '') + '</span>' +
        '</div>' +
        '<div class="chapter-title-row">' +
          '<div>' +
            '<h1>' + escapeHtml(chapter.title) + '</h1>' +
            (chapter.englishTitle ? '<div class="chapter-en-title">' + escapeHtml(chapter.englishTitle) + '</div>' : '') +
          '</div>' +
          '<button type="button" class="complete-toggle-btn' + (isDone ? ' completed' : '') + '" data-toggle-complete="1"' +
            (!isDone && !isUnlocked ? ' disabled aria-disabled="true" title="በቅደም ተከተል፦ መጀመሪያ ቀዳሚ ምዕራፎችን አጠናቅቅ"' : '') + '>' +
            (isDone ? '✅ የተጠና ምዕራፍ (ተጠናቋል)' : (!isUnlocked ? '🔒 በቅደም ተከተል አጠናቅቅ' : '⬜ የተጠና ምዕራፍ ብለህ ምልክት አድርግ')) +
          '</button>' +
        '</div>' +
      '</div>'
    );

    html.push(
      '<div class="chapter-tabs" role="tablist">' +
        '<button type="button" role="tab" class="tab-btn' + (state.tab === 'part2' ? ' active' : '') + '" data-switch-tab="part2">1. ሙሉ ማብራሪያ</button>' +
        '<button type="button" role="tab" class="tab-btn' + (state.tab === 'part3' ? ' active' : '') + '" data-switch-tab="part3">2. የምዕራፍ ፈተና</button>' +
      '</div>'
    );

    html.push('<div id="chapter-tab-body">');
    if (state.tab !== 'part3') {
      html.push(renderPart2(book, chapter));
    }
    html.push('</div>');

    html.push(
      '<div class="chapter-pager">' +
        (prevCh
          ? '<button type="button" class="tool-btn" data-open-chapter="' + escapeHtml(book.id + '|' + prevCh.id) + '">← ቀዳሚ፡ ' + escapeHtml(prevCh.title) + '</button>'
          : '<span></span>') +
        (nextCh
          ? '<button type="button" class="tool-btn primary" data-open-chapter="' + escapeHtml(book.id + '|' + nextCh.id) + '">ቀጣይ፡ ' + escapeHtml(nextCh.title) + ' →</button>'
          : '<span></span>') +
      '</div>'
    );

    main.innerHTML = html.join('');

    if (state.tab === 'part3') {
      var bodyEl = document.getElementById('chapter-tab-body');
      if (!chapter.part3 || chapter.status === 'toc_only') {
        bodyEl.innerHTML = renderTocOnlyFallback(book, chapter, 'የምዕራፍ ፈተና');
      } else {
        quizEngine.renderExam(bodyEl, chapter, {
          answersHidden: state.answersHidden,
          isBilingual: !!book.isBilingual,
          onSubmitScore: function (score) {
            if (authApi && state.user) {
              state.examHistory = authApi.recordExamScore(state.user.id, {
                bookId: book.id,
                bookTitle: book.title,
                chapterId: chapter.id,
                chapterTitle: chapter.title,
                earned: score.earned,
                total: score.total,
                pct: score.pct
              });
            }
            if (score.pct >= 75 && !state.completed[chapter.id] && isChapterUnlocked(book, chapter.id)) {
              markChapterComplete(book, chapter, true);
              renderSidebar();
              showToast('✓ ምዕራፍ ተጠናቋል፦ ' + chapter.title);
            }
          }
        });
      }
    }

    var homeBtn = main.querySelector('[data-nav-home]');
    if (homeBtn) homeBtn.addEventListener('click', navigateToDashboard);

    var bookBtn = main.querySelector('[data-open-book]');
    if (bookBtn) {
      bookBtn.addEventListener('click', function () {
        navigateToBook(bookBtn.getAttribute('data-open-book'));
      });
    }

    var compBtn = main.querySelector('[data-toggle-complete]');
    if (compBtn) {
      compBtn.addEventListener('click', function () {
        markChapterComplete(book, chapter, !state.completed[chapter.id]);
        renderAll();
      });
    }

    main.querySelectorAll('[data-switch-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.tab = btn.getAttribute('data-switch-tab');
        state.lastView = { bookId: book.id, chapterId: chapter.id, tab: state.tab };
        savePrefs();
        renderChapterView(main, book, chapter);
      });
    });

    main.querySelectorAll('[data-open-chapter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var parts = btn.getAttribute('data-open-chapter').split('|');
        navigateToChapter(parts[0], parts[1], 'part2');
      });
    });
  }

  function renderMain() {
    var main = document.getElementById('main-content');
    if (!main) return;

    if (state.view === 'media' && mediaCenter) {
      mediaCenter.render(main, {
        getCurrentUser: function () { return state.user; },
        getAnswersHidden: function () { return state.answersHidden; },
        showToast: showToast,
        onRecordScore: function (entry) {
          if (authApi && state.user) {
            state.examHistory = authApi.recordExamScore(state.user.id, entry);
          }
        },
        onPrintCustomItem: function (item) {
          var fakeBook = { id: 'custom', title: item.subjectName || 'ብጁ ፈተና እና ኖት', subtitle: item.title };
          var fakeCh = {
            id: item.id,
            title: item.title,
            pageRange: 'ብጁ ፈተና / ኖት',
            status: 'ready',
            part2: item.part2,
            part3: item.part3
          };
          var printStage = document.getElementById('print-stage');
          if (!printStage) return;
          printStage.innerHTML = buildChapterPrintHtml(fakeBook, fakeCh, !state.answersHidden);
          global.print();
        }
      });
      return;
    }

    if (state.view === 'book') {
      var book = registry.getBookById(state.bookId);
      if (book) {
        renderBookOverview(main, book);
        return;
      }
    } else if (state.view === 'chapter') {
      var cBook = registry.getBookById(state.bookId);
      var ch = registry.getChapterById(state.bookId, state.chapterId);
      if (cBook && ch) {
        renderChapterView(main, cBook, ch);
        return;
      }
    }

    state.view = 'dashboard';
    renderDashboard(main);
  }

  function renderAll() {
    applyTheme();
    applySidebarCollapsed();
    applyFontSize();
    updateParentToggleBtn();
    updateUserHeader();
    updateMobileBottomNav();
    renderSidebar();
    renderMain();
  }

  // Global Search across all books, TOCs, Part 1, Part 2, and Part 3
  function runGlobalSearch(query) {
    var q = String(query || '').trim();
    var panel = document.getElementById('search-results');
    var clearBtn = document.getElementById('search-clear-btn');
    if (!panel) return;

    if (clearBtn) clearBtn.classList.toggle('visible', q.length > 0);
    if (q.length < 2) {
      panel.classList.remove('open');
      panel.innerHTML = '';
      return;
    }

    var qLower = q.toLowerCase();
    var matches = [];
    var perChapterTab = {};

    function pushMatch(book, chapter, tab, tabLabel, text) {
      if (!text) return;
      var plain = String(text).replace(/<[^>]+>/g, ' ');
      var idx = plain.toLowerCase().indexOf(qLower);
      if (idx === -1) return;
      // በአንድ ምዕራፍ ውስጥ ከአንድ ዓይነት ይዘት (ኖት / ወሳኝ ነጥብ / ፈተና ...) ቢበዛ 3 ውጤቶች ብቻ
      // እንዲታዩ — ይህም ውጤቶቹ በሁሉም ምዕራፎችና ክፍሎች እንዲሰራጩ ያደርጋል።
      var capKey = chapter.id + '|' + tab + '|' + tabLabel;
      perChapterTab[capKey] = perChapterTab[capKey] || 0;
      if (perChapterTab[capKey] >= 3) return;
      perChapterTab[capKey] += 1;
      var start = Math.max(0, idx - 35);
      var end = Math.min(plain.length, idx + q.length + 55);
      var snippet = (start > 0 ? '...' : '') + plain.slice(start, end) + (end < plain.length ? '...' : '');
      matches.push({
        book: book,
        chapter: chapter,
        tab: tab,
        tabLabel: tabLabel,
        snippet: snippet
      });
    }

    registry.getSearchableBooks().forEach(function (book) {
      (book.chapters || []).forEach(function (ch) {
        pushMatch(book, ch, 'part2', 'ርዕስ', ch.title + ' ' + (ch.englishTitle || ''));
        (ch.tocSubtopics || []).forEach(function (s) {
          pushMatch(book, ch, 'part2', 'ማውጫ', s);
        });
        if (ch.part2) {
          (ch.part2.sections || []).forEach(function (sec) {
            pushMatch(book, ch, 'part2', 'ሙሉ ኖት', sec.heading);
            (sec.blocks || []).forEach(function (blk) {
              var blob = [blk.title, blk.term, blk.text, blk.formula, blk.problem, blk.answer].join(' ');
              if (blk.items) {
                blob += ' ' + blk.items.map(function (it) {
                  return typeof it === 'string' ? it : (it.en + ' ' + it.am);
                }).join(' ');
              }
              if (blk.steps) blob += ' ' + blk.steps.join(' ');
              pushMatch(book, ch, 'part2', 'ሙሉ ኖት', blob);
            });
          });
          (ch.part2.reviewExercises || []).forEach(function (ex) {
            pushMatch(book, ch, 'part2', 'የክለሳ መልመጃ', ex.question + ' ' + ex.answer);
          });
        }
        var ef = getExamFocus(ch);
        if (ef) {
          (ef.traps || []).forEach(function (t) {
            pushMatch(book, ch, 'part2', 'ወሳኝ ነጥብ', t.not + ' ' + t.always + ' ' + t.why);
          });
          (ef.defs || []).forEach(function (d) {
            pushMatch(book, ch, 'part2', 'ወሳኝ ነጥብ', d.term + ' ' + d.meaning);
          });
          (ef.pairs || []).forEach(function (p) {
            pushMatch(book, ch, 'part2', 'ወሳኝ ነጥብ', p.a + ' ' + p.b + ' ' + p.rule);
          });
          (ef.examples || []).forEach(function (ex) {
            pushMatch(book, ch, 'part2', 'ወሳኝ ነጥብ', ex);
          });
          (ef.tips || []).forEach(function (tip) {
            pushMatch(book, ch, 'part2', 'ወሳኝ ነጥብ', tip);
          });
        }
        if (ch.part3) {
          (ch.part3.trueFalse || []).forEach(function (tf) {
            pushMatch(book, ch, 'part3', 'ፈተና (እውነት/ሐሰት)', (tf.statement || tf.text || '') + ' ' + (tf.amTranslation || ''));
          });
          (ch.part3.multipleChoice || []).forEach(function (mc) {
            var optTxt = (mc.options || []).map(function (o) { return o.text; }).join(' ');
            pushMatch(book, ch, 'part3', 'ፈተና (ምርጫ)', mc.question + ' ' + optTxt);
          });
          (ch.part3.shortAnswer || []).forEach(function (sa) {
            pushMatch(book, ch, 'part3', 'ፈተና (አጭር መልስ)', (sa.prompt || sa.question || '') + ' ' + sa.modelAnswer);
          });
        }
      });
    });

    // Deduplicate by book+chapter+tab and cap at 25 results
    var seen = {};
    var unique = [];
    for (var i = 0; i < matches.length; i++) {
      var m = matches[i];
      var key = m.book.id + '|' + m.chapter.id + '|' + m.tab + '|' + m.snippet.slice(0, 30);
      if (!seen[key]) {
        seen[key] = true;
        unique.push(m);
        if (unique.length >= 25) break;
      }
    }

    if (unique.length === 0) {
      panel.innerHTML =
        '<div class="search-results-header">ፍለጋ፡ «' + escapeHtml(q) + '»</div>' +
        '<div style="padding:14px;color:var(--ink-muted);">ምንም ተዛማጅ ቃል አልተገኘም። ሌላ ቃል ይሞክሩ።</div>';
      panel.classList.add('open');
      return;
    }

    var escapedQ = escapeHtml(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    var hiRegex = new RegExp('(' + escapedQ + ')', 'gi');

    var rowsHtml = unique.map(function (m) {
      var highlighted = escapeHtml(m.snippet).replace(hiRegex, '<mark>$1</mark>');
      return (
        '<button type="button" class="search-result-item" data-search-jump="' + escapeHtml(m.book.id + '|' + m.chapter.id + '|' + m.tab) + '">' +
          '<div class="search-result-meta">' +
            '<span class="search-book-tag" style="background:' + escapeHtml(m.book.color || '#0f6b5e') + ';">' + escapeHtml(m.book.title) + '</span>' +
            '<span class="search-tab-tag">' + escapeHtml(m.tabLabel) + '</span>' +
          '</div>' +
          '<div class="search-result-title">' + escapeHtml(m.chapter.title) + '</div>' +
          '<div class="search-result-snippet">' + highlighted + '</div>' +
        '</button>'
      );
    }).join('');

    panel.innerHTML =
      '<div class="search-results-header">የፍለጋ ውጤቶች (' + unique.length + ')</div>' +
      rowsHtml;
    panel.classList.add('open');

    panel.querySelectorAll('[data-search-jump]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var parts = btn.getAttribute('data-search-jump').split('|');
        panel.classList.remove('open');
        navigateToChapter(parts[0], parts[1], parts[2]);
        toggleMobileDrawer(false);
      });
    });
  }

  // ⭐ ወሳኝ የፈተና ነጥቦችን ለህትመት (Print / PDF) ማዘጋጀት
  function buildExamFocusPrintHtml(focus) {
    if (!focus) return '';
    var html = [];
    html.push('<div class="print-part-heading">⭐ ለፈተና መያዝ ያለባቸው ወሳኝ ቁልፍ ነጥቦች</div>');

    if (focus.traps && focus.traps.length) {
      html.push('<div class="print-box"><strong>🪤 የፈተና ወጥመዶች — «X አይደለም፤ ሁልጊዜ Y»፦</strong><ul>');
      focus.traps.forEach(function (t) {
        html.push(
          '<li><strong>❌ ' + safeRichHtml(t.not || '') + '</strong> → <strong>✅ ' + safeRichHtml(t.always || '') + '</strong>' +
            (t.why ? ' — ' + safeRichHtml(t.why) : '') +
          '</li>'
        );
      });
      html.push('</ul></div>');
    }

    if (focus.defs && focus.defs.length) {
      html.push('<div class="print-box"><strong>📌 ትርጓሜዎችና ቀመሮች፦</strong><ul>');
      focus.defs.forEach(function (d) {
        html.push('<li><strong>' + safeRichHtml(d.term || '') + '፦</strong> ' + safeRichHtml(d.meaning || '') + '</li>');
      });
      html.push('</ul></div>');
    }

    if (focus.pairs && focus.pairs.length) {
      html.push('<div class="print-box"><strong>⚖️ ወሳኝ ልዩነቶች፦</strong><ul>');
      focus.pairs.forEach(function (p) {
        html.push(
          '<li><strong>' + safeRichHtml(p.a || '') + '</strong> ≠ <strong>' + safeRichHtml(p.b || '') + '</strong> — ' +
            safeRichHtml(p.rule || '') +
          '</li>'
        );
      });
      html.push('</ul></div>');
    }

    if (focus.examples && focus.examples.length) {
      html.push('<div class="print-box"><strong>🔎 ምሳሌዎች፦</strong><ul>');
      focus.examples.forEach(function (ex) {
        html.push('<li>' + safeRichHtml(ex) + '</li>');
      });
      html.push('</ul></div>');
    }

    if (focus.tips && focus.tips.length) {
      html.push('<div class="print-box"><strong>🧠 የማስታወሻ ዘዴዎች፦</strong><ul>');
      focus.tips.forEach(function (tip) {
        html.push('<li>' + safeRichHtml(tip) + '</li>');
      });
      html.push('</ul></div>');
    }

    return html.join('');
  }

  // Printable Book / PDF Generator
  function buildChapterPrintHtml(book, chapter, includeAnswers) {
    var html = [];
    html.push('<section class="print-chapter">');
    html.push(
      '<div class="print-chapter-banner">' +
        '<div style="font-size:10pt;color:#444;">' + escapeHtml(book.title) + ' — ' + escapeHtml(chapter.pageRange || '') + '</div>' +
        '<h1>' + escapeHtml(chapter.title) + '</h1>' +
        (chapter.englishTitle ? '<div style="font-size:11pt;color:#333;">' + escapeHtml(chapter.englishTitle) + '</div>' : '') +
      '</div>'
    );

    if (chapter.status === 'toc_only' || !chapter.part2) {
      html.push('<div class="print-box"><strong>የምዕራፉ ንዑስ ርዕሶች (ማውጫ)፦</strong><ul>');
      (chapter.tocSubtopics || []).forEach(function (s) {
        html.push('<li>' + escapeHtml(s) + '</li>');
      });
      html.push('</ul><p style="font-size:9.5pt;color:#555;">ማሳሰቢያ፡ ሙሉው ኖት እና ፈተና በዝግጅት ላይ ነው።</p></div>');
      html.push('</section>');
      return html.join('');
    }

    // Print Part 2
    if (chapter.part2) {
      var p2 = chapter.part2;
      html.push('<div class="print-part-heading">ክፍል 1፡ ሙሉ ማብራሪያ (ኖት)</div>');
      (p2.sections || []).forEach(function (sec) {
        if (sec.heading) html.push('<h3 style="margin:10px 0 6px;">' + escapeHtml(sec.heading) + '</h3>');
        (sec.blocks || []).forEach(function (blk) {
          if (blk.type === 'table') {
            html.push('<table class="print-table"><thead><tr>' +
              (blk.headers || []).map(function (h) { return '<th>' + escapeHtml(h) + '</th>'; }).join('') +
              '</tr></thead><tbody>' +
              (blk.rows || []).map(function (r) {
                return '<tr>' + r.map(function (c) { return '<td>' + safeRichHtml(c) + '</td>'; }).join('') + '</tr>';
              }).join('') +
              '</tbody></table>');
          } else if (blk.type === 'bilingualList') {
            html.push('<div class="print-box"><strong>' + escapeHtml(blk.title || '') + '</strong><ul>' +
              (blk.items || []).map(function (it) {
                return '<li><strong>' + safeRichHtml(it.en) + '</strong> — ' + safeRichHtml(it.am) + '</li>';
              }).join('') +
            '</ul></div>');
          } else if (blk.type === 'workedExample') {
            html.push('<div class="print-box"><strong>' + escapeHtml(blk.title || '') + '</strong>' +
              (blk.problem ? '<p>' + safeRichHtml(blk.problem) + '</p>' : '') +
              '<ol>' + (blk.steps || []).map(function (st) { return '<li>' + safeRichHtml(st) + '</li>'; }).join('') + '</ol>' +
              (blk.answer ? '<div><strong>መልስ፡</strong> ' + safeRichHtml(blk.answer) + '</div>' : '') +
            '</div>');
          } else if (blk.type === 'list') {
            html.push('<div class="print-box"><strong>' + escapeHtml(blk.title || '') + '</strong><ul>' +
              (blk.items || []).map(function (it) { return '<li>' + safeRichHtml(it) + '</li>'; }).join('') +
            '</ul></div>');
          } else {
            html.push('<div class="print-box">' +
              (blk.title ? '<strong>' + escapeHtml(blk.title) + '፡</strong> ' : '') +
              (blk.term ? '<strong>' + escapeHtml(blk.term) + '፡</strong> ' : '') +
              safeRichHtml(blk.text || blk.formula || '') +
            '</div>');
          }
        });
      });

      if (p2.reviewExercises && p2.reviewExercises.length) {
        html.push('<div class="print-box"><strong>የመጽሐፉ ማጠቃለያ መልመጃዎች፦</strong>');
        p2.reviewExercises.forEach(function (ex) {
          html.push('<div style="margin-top:6px;"><div>' + safeRichHtml(ex.question) + '</div>' +
            (includeAnswers ? '<div><em>መልስ፡</em> ' + safeRichHtml(ex.answer) + '</div>' : '') +
          '</div>');
        });
        html.push('</div>');
      }

      // ⭐ ወሳኝ የፈተና ነጥቦች — በህትመት ውስጥ ከሙሉ ኖትና ከክለሳ መልመጃዎች በኋላ፣ ከምዕራፉ ፈተና በፊት
      html.push(buildExamFocusPrintHtml(getExamFocus(chapter)));
    }

    // Print Part 3
    if (chapter.part3) {
      var p3 = chapter.part3;
      html.push('<div class="print-part-heading">ክፍል 2፡ የምዕራፉ ሙሉ ፈተና</div>');
      var answerKeyItems = [];

      if (p3.trueFalse && p3.trueFalse.length) {
        html.push('<h4>1. እውነት ወይም ሐሰት</h4>');
        p3.trueFalse.forEach(function (q) {
          var qText = q.statement || q.text || '';
          html.push('<div class="print-question">________ ' + safeRichHtml(qText) + '</div>');
          answerKeyItems.push(safeRichHtml(qText) + ' → <strong>' + (q.answer ? 'እውነት' : 'ሐሰት') + '</strong>' + (q.explanation ? ' (' + safeRichHtml(q.explanation) + ')' : ''));
        });
      }

      if (p3.matching && p3.matching.columnA && p3.matching.columnA.length) {
        html.push('<h4>2. አምድ «ሀ» ከአምድ «ለ» ማዛመድ</h4>');
        html.push('<table class="print-table"><thead><tr><th>አምድ «ሀ»</th><th>አምድ «ለ»</th></tr></thead><tbody>');
        var maxRows = Math.max(p3.matching.columnA.length, (p3.matching.columnB || []).length);
        for (var r = 0; r < maxRows; r++) {
          var a = p3.matching.columnA[r];
          var b = (p3.matching.columnB || [])[r];
          html.push('<tr><td>' + (a ? '____ ' + safeRichHtml(a.text) : '') + '</td><td>' + (b ? '<strong>' + escapeHtml(b.letter) + '.</strong> ' + safeRichHtml(b.text) : '') + '</td></tr>');
          if (a) answerKeyItems.push(safeRichHtml(a.text) + ' → <strong>' + escapeHtml(a.correctMatch) + '</strong>');
        }
        html.push('</tbody></table>');
      }

      if (p3.multipleChoice && p3.multipleChoice.length) {
        html.push('<h4>3. ምርጫ</h4>');
        p3.multipleChoice.forEach(function (q) {
          html.push('<div class="print-question"><div><strong>' + safeRichHtml(q.question) + '</strong></div><div>' +
            (q.options || []).map(function (o) { return '<span style="margin-inline-end:16px;">' + escapeHtml(o.letter) + '. ' + safeRichHtml(o.text) + '</span>'; }).join('') +
          '</div></div>');
          answerKeyItems.push(safeRichHtml(q.question) + ' → <strong>' + escapeHtml(q.answer) + '</strong>' + (q.explanation ? ' (' + safeRichHtml(q.explanation) + ')' : ''));
        });
      }

      if (p3.shortAnswer && p3.shortAnswer.length) {
        html.push('<h4>4. ባዶ ቦታ መሙላትና አጭር መልስ</h4>');
        p3.shortAnswer.forEach(function (sa) {
          var saText = sa.prompt || sa.question || '';
          html.push('<div class="print-question">' + safeRichHtml(saText) + ' <span class="print-answer-line"></span></div>');
          answerKeyItems.push(safeRichHtml(saText) + ' → <strong>' + safeRichHtml(sa.modelAnswer) + '</strong>' + (sa.explanation ? ' (' + safeRichHtml(sa.explanation) + ')' : ''));
        });
      }

      if (includeAnswers && answerKeyItems.length) {
        html.push('<div class="print-answer-key"><h4>🔑 የመልስ መስጫ እና ማብራሪያ</h4>');
        answerKeyItems.forEach(function (item) {
          html.push('<div class="print-answer-item">• ' + item + '</div>');
        });
        html.push('</div>');
      }
    }

    html.push('</section>');
    return html.join('');
  }

  function triggerPrint(scope, includeAnswers) {
    var printStage = document.getElementById('print-stage');
    if (!printStage) return;

    var book = registry.getBookById(state.bookId) || registry.books[0];
    var html = [];

    if (scope === 'chapter' && state.chapterId) {
      var ch = registry.getChapterById(book.id, state.chapterId);
      if (ch) {
        html.push(buildChapterPrintHtml(book, ch, includeAnswers));
      }
    } else {
      // Entire Book Cover + TOC + Chapters
      html.push(
        '<div class="print-cover">' +
          '<div style="font-size:12pt;margin-bottom:10px;">የ1ኛ ክፍል ሙሉ የጥናትና የፈተና መጽሐፍ</div>' +
          '<h1>' + escapeHtml(book.title) + '</h1>' +
          '<div class="print-subtitle">' + escapeHtml(book.subtitle || '') + '</div>' +
          '<div style="font-size:11pt;">ያለ ኢንተርኔት ለወላጅና ለተማሪ የተዘጋጀ የጥናት ኖት እና የምዕራፍ ፈተናዎች</div>' +
        '</div>'
      );
      html.push('<div class="print-toc"><h2>የመጽሐፉ ማውጫ</h2><ol>');
      (book.chapters || []).forEach(function (c) {
        html.push('<li><strong>' + escapeHtml(c.title) + '</strong> (' + escapeHtml(c.pageRange || '') + ')</li>');
      });
      html.push('</ol></div>');
      (book.chapters || []).forEach(function (c) {
        html.push(buildChapterPrintHtml(book, c, includeAnswers));
      });
    }

    printStage.innerHTML = html.join('');
    closePrintModal();
    global.print();
  }

  function openPrintModal() {
    var modal = document.getElementById('print-modal');
    if (!modal) return;
    var chBtn = document.getElementById('print-chapter-btn');
    var bookBtn = document.getElementById('print-book-btn');
    var includeChk = document.getElementById('print-include-answers');

    var hasChapter = state.view === 'chapter' && !!state.chapterId;
    var activeBook = registry.getBookById(state.bookId) || registry.books[0];

    if (chBtn) {
      chBtn.disabled = !hasChapter;
      chBtn.querySelector('small').textContent = hasChapter
        ? 'በአሁኑ ጊዜ የተከፈተውን ምዕራፍ (ሙሉ ማብራሪያ + ፈተና) አትም'
        : 'መጀመሪያ አንድ ምዕራፍ ይክፈቱ';
    }
    if (bookBtn && activeBook) {
      bookBtn.querySelector('strong').textContent = '📚 ሙሉ «' + activeBook.title + '» መጽሐፍን አትም';
    }
    if (includeChk) {
      includeChk.checked = !state.answersHidden;
    }
    modal.classList.add('open');
  }

  function closePrintModal() {
    var modal = document.getElementById('print-modal');
    if (modal) modal.classList.remove('open');
  }

  function bindGlobalEvents() {
    var menuBtn = document.getElementById('menu-toggle-btn');
    var closeSidebarBtn = document.getElementById('sidebar-close-btn');
    var backdrop = document.getElementById('mobile-backdrop');
    var brandBtn = document.getElementById('brand-home-btn');
    var parentBtn = document.getElementById('parent-toggle-btn');
    var searchInput = document.getElementById('global-search-input');
    var searchClear = document.getElementById('search-clear-btn');
    var searchPanel = document.getElementById('search-results');
    var printOpenBtn = document.getElementById('open-print-modal-btn');
    var printCloseBtn = document.getElementById('close-print-modal-btn');
    var printModal = document.getElementById('print-modal');
    var printChapterBtn = document.getElementById('print-chapter-btn');
    var printBookBtn = document.getElementById('print-book-btn');

    var desktopSidebarBtn = document.getElementById('desktop-sidebar-toggle-btn');
    var sidebarEdgeBtn = document.getElementById('sidebar-edge-toggle');

    if (menuBtn) menuBtn.addEventListener('click', function () { toggleMobileDrawer(true); });
    if (desktopSidebarBtn) desktopSidebarBtn.addEventListener('click', function () { toggleSidebarCollapsed(); });
    if (sidebarEdgeBtn) sidebarEdgeBtn.addEventListener('click', function () { toggleSidebarCollapsed(); });
    if (closeSidebarBtn) closeSidebarBtn.addEventListener('click', function () { toggleMobileDrawer(false); });

    // የቁልፍ ሰሌዳ አቋራጮች፦ «[» ማውጫውን ይቀያይራል፤ «Esc» ይዘጋል/ያጠፋል።
    document.addEventListener('keydown', function (ev) {
      var target = ev.target;
      var tag = target && target.tagName ? String(target.tagName).toLowerCase() : '';
      var isTyping = tag === 'input' || tag === 'textarea' || tag === 'select' ||
        (target && target.isContentEditable);

      if (ev.key === '[' && !ev.ctrlKey && !ev.metaKey && !ev.altKey) {
        if (isTyping) return;
        ev.preventDefault();
        if (isDesktopLayout()) {
          toggleSidebarCollapsed();
        } else {
          toggleMobileDrawer();
        }
        return;
      }

      if (ev.key === 'Escape') {
        var searchPanelEl = document.getElementById('search-results');
        if (searchPanelEl && searchPanelEl.classList.contains('open')) {
          searchPanelEl.classList.remove('open');
          return;
        }
        var sidebarEl = document.getElementById('sidebar');
        if (sidebarEl && sidebarEl.classList.contains('open')) {
          toggleMobileDrawer(false);
          return;
        }
        if (isDesktopLayout() && !state.sidebarCollapsed) {
          setSidebarCollapsed(true);
        }
      }
    });
    if (backdrop) backdrop.addEventListener('click', function () { toggleMobileDrawer(false); });
    if (brandBtn) brandBtn.addEventListener('click', function () { navigateToDashboard(); toggleMobileDrawer(false); });

    if (parentBtn) {
      parentBtn.addEventListener('click', function () {
        state.answersHidden = !state.answersHidden;
        savePrefs();
        updateParentToggleBtn();
        renderMain();
      });
    }

    document.querySelectorAll('[data-font-opt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.fontSize = btn.getAttribute('data-font-opt');
        savePrefs();
        applyFontSize();
      });
    });

    if (searchInput) {
      var timer = null;
      searchInput.addEventListener('input', function () {
        clearTimeout(timer);
        timer = setTimeout(function () {
          runGlobalSearch(searchInput.value);
        }, 140);
      });
      searchInput.addEventListener('focus', function () {
        if (searchInput.value.trim().length >= 2) runGlobalSearch(searchInput.value);
      });
    }

    if (searchClear && searchInput) {
      searchClear.addEventListener('click', function () {
        searchInput.value = '';
        runGlobalSearch('');
        searchInput.focus();
      });
    }

    document.addEventListener('click', function (ev) {
      if (searchPanel && !ev.target.closest('.search-wrap')) {
        searchPanel.classList.remove('open');
      }
    });

    if (printOpenBtn) printOpenBtn.addEventListener('click', openPrintModal);
    if (printCloseBtn) printCloseBtn.addEventListener('click', closePrintModal);
    if (printModal) {
      printModal.addEventListener('click', function (ev) {
        if (ev.target === printModal) closePrintModal();
      });
    }

    if (printChapterBtn) {
      printChapterBtn.addEventListener('click', function () {
        var inc = document.getElementById('print-include-answers');
        triggerPrint('chapter', inc ? inc.checked : true);
      });
    }
    if (printBookBtn) {
      printBookBtn.addEventListener('click', function () {
        var inc = document.getElementById('print-include-answers');
        triggerPrint('book', inc ? inc.checked : true);
      });
    }

    // Theme Toggle (Day / Night Mode)
    var themeBtn = document.getElementById('theme-toggle-btn');
    function toggleTheme() {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      savePrefs();
      applyTheme();
      showToast(state.theme === 'dark' ? '🌙 የሌሊት ገጽታ ነቅቷል' : '☀️ የቀን ገጽታ ነቅቷል');
    }
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

    // Mobile Bottom Navigation
    document.querySelectorAll('#mobile-bottom-nav [data-mnav]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-mnav');
        if (target === 'home') {
          navigateToDashboard();
          toggleMobileDrawer(false);
        } else if (target === 'books') {
          toggleMobileDrawer(true);
        } else if (target === 'media') {
          navigateToMedia('pdfs');
          toggleMobileDrawer(false);
        } else if (target === 'theme') {
          toggleTheme();
        } else if (target === 'settings') {
          openSettingsModal();
        }
      });
    });

    // Settings, Backup/Restore & Logout
    var openSettingsBtn = document.getElementById('open-settings-btn');
    var closeSettingsBtn = document.getElementById('close-settings-modal-btn');
    var settingsModal = document.getElementById('settings-modal');
    var logoutBtn = document.getElementById('logout-btn');
    var settingsLogoutBtn = document.getElementById('settings-logout-btn');
    var backupExportBtn = document.getElementById('backup-export-btn');
    var backupImportInput = document.getElementById('backup-import-input');

    function openSettingsModal() {
      if (!settingsModal) return;
      var card = document.getElementById('settings-user-card');
      var histEl = document.getElementById('settings-score-history');
      var totals = countCoreTotals();
      if (card && state.user) {
        card.innerHTML =
          '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;">' +
            '<div>' +
              '<strong>👤 ' + escapeHtml(state.user.fullName) + '</strong> ' +
              '<span class="status-badge ready">' + escapeHtml(authApi.getRoleLabel(state.user.role)) + '</span>' +
              '<div style="font-size:0.84rem;color:var(--ink-muted);">መለያ፡ ' + escapeHtml(state.user.identifier) + ' | የተጠኑ ምዕራፎች፡ ' + totals.done + '/' + totals.total + '</div>' +
            '</div>' +
          '</div>';
      }
      if (histEl) {
        if (!state.examHistory || !state.examHistory.length) {
          histEl.innerHTML = '<div style="color:var(--ink-muted);font-size:0.86rem;">እስካሁን የተመዘገበ የፈተና ውጤት የለም። ማንኛውንም የምዕራፍ ፈተና ሲያርሙ ውጤቱ እዚህ ይመዘገባል።</div>';
        } else {
          histEl.innerHTML = state.examHistory.slice(0, 20).map(function (h) {
            var dt = h.date ? new Date(h.date).toLocaleDateString('am-ET') : '';
            var badgeCls = h.pct >= 75 ? 'ready' : '';
            return (
              '<div class="history-row">' +
                '<div><strong>' + escapeHtml(h.chapterTitle || '') + '</strong><div style="font-size:0.76rem;color:var(--ink-muted);">' + escapeHtml(h.bookTitle || '') + (dt ? ' • ' + dt : '') + '</div></div>' +
                '<span class="status-badge ' + badgeCls + '">' + h.earned + '/' + h.total + ' (' + h.pct + '%)</span>' +
              '</div>'
            );
          }).join('');
        }
      }
      settingsModal.classList.add('open');
    }

    function closeSettingsModal() {
      if (settingsModal) settingsModal.classList.remove('open');
    }

    function performLogout() {
      closeSettingsModal();
      if (authApi) authApi.logout();
      state.user = null;
      updateUserHeader();
      openAuthScreen('login');
      showToast('🚪 ከመለያዎ ወጥተዋል።');
    }

    if (openSettingsBtn) openSettingsBtn.addEventListener('click', openSettingsModal);
    if (closeSettingsBtn) closeSettingsBtn.addEventListener('click', closeSettingsModal);
    if (settingsModal) {
      settingsModal.addEventListener('click', function (ev) {
        if (ev.target === settingsModal) closeSettingsModal();
      });
    }
    if (logoutBtn) logoutBtn.addEventListener('click', performLogout);
    if (settingsLogoutBtn) settingsLogoutBtn.addEventListener('click', performLogout);

    if (backupExportBtn && authApi) {
      backupExportBtn.addEventListener('click', function () {
        authApi.exportFullBackup().then(function (data) {
          var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
          var url = URL.createObjectURL(blob);
          var a = document.createElement('a');
          a.href = url;
          a.download = 'grade1-study-backup-' + new Date().toISOString().slice(0, 10) + '.json';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
          showToast('💾 መጠባበቂያ ፋይል (Backup JSON) ወርዷል!');
        }).catch(function () {
          showToast('⚠️ መጠባበቂያ ማውረድ አልተቻለም።');
        });
      });
    }

    if (backupImportInput && authApi) {
      backupImportInput.addEventListener('change', function () {
        var file = backupImportInput.files && backupImportInput.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function () {
          try {
            var parsed = JSON.parse(String(reader.result || ''));
            authApi.importFullBackup(parsed).then(function (res) {
              loadUserScopedState();
              closeSettingsModal();
              renderAll();
              showToast('✅ መጠባበቂያው ተመልሷል! (' + res.vault.pdfs + ' PDF, ' + res.vault.images + ' ፎቶ, ' + res.vault.customItems + ' ብጁ ፈተና)');
            }).catch(function (err) {
              showToast('⚠️ ' + (err && err.message ? err.message : 'መመለስ አልተቻለም።'));
            });
          } catch (e) {
            showToast('⚠️ የተመረጠው ፋይል ትክክለኛ JSON አይደለም።');
          }
          backupImportInput.value = '';
        };
        reader.readAsText(file);
      });
    }

    // PWA Install Prompt & Service Worker
    function triggerPwaInstall() {
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        deferredInstallPrompt.userChoice.then(function (choice) {
          if (choice && choice.outcome === 'accepted') {
            showToast('📲 አፑ በመሣሪያዎ ላይ ተጭኗል!');
          }
          deferredInstallPrompt = null;
          var btn = document.getElementById('install-pwa-btn');
          if (btn) btn.style.display = 'none';
        });
      } else {
        showToast('📲 ለመጫን የብራውዘሩን ሜኑ → «Add to Home screen / Install App» ይጫኑ (በhttp/https ዌብሳይት ላይ ሲከፈት)።');
      }
    }

    var installBtn = document.getElementById('install-pwa-btn');
    var settingsInstallBtn = document.getElementById('settings-pwa-install-btn');
    if (installBtn) installBtn.addEventListener('click', triggerPwaInstall);
    if (settingsInstallBtn) settingsInstallBtn.addEventListener('click', triggerPwaInstall);

    global.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      deferredInstallPrompt = e;
      if (installBtn) installBtn.style.display = 'inline-flex';
    });

    if ('serviceWorker' in navigator && (global.location.protocol === 'http:' || global.location.protocol === 'https:')) {
      var hadSwController = !!navigator.serviceWorker.controller;
      var swReloading = false;
      navigator.serviceWorker.addEventListener('controllerchange', function () {
        // A new version took over: load the page again to show the new content.
        if (!hadSwController || swReloading) return;
        swReloading = true;
        global.location.reload();
      });
      navigator.serviceWorker.register('./service-worker.js').then(function (reg) {
        // Ask the browser for a new service worker now and on every check.
        reg.update().catch(function () {});
        global.setInterval(function () {
          reg.update().catch(function () {});
        }, 30 * 60 * 1000);
      }).catch(function () {
        // Ignore registration error in restricted environments
      });
    }

    // Auth Screen Wiring
    bindAuthEvents();
    if (mediaCenter) mediaCenter.bindGlobalModals();
  }

  function showAuthError(msg) {
    var box = document.getElementById('auth-error-box');
    if (!box) return;
    if (!msg) {
      box.textContent = '';
      box.classList.remove('visible');
    } else {
      box.textContent = msg;
      box.classList.add('visible');
    }
  }

  function openAuthScreen(mode) {
    var screen = document.getElementById('auth-screen');
    if (!screen) return;
    setAuthMode(mode || 'login');
    showAuthError('');
    screen.classList.add('open');
  }

  function closeAuthScreen() {
    var screen = document.getElementById('auth-screen');
    if (screen) screen.classList.remove('open');
  }

  function setAuthMode(mode) {
    var isSignup = mode === 'signup';
    var loginTab = document.getElementById('auth-tab-login');
    var signupTab = document.getElementById('auth-tab-signup');
    var loginForm = document.getElementById('login-form');
    var signupForm = document.getElementById('signup-form');
    if (loginTab) loginTab.classList.toggle('active', !isSignup);
    if (signupTab) signupTab.classList.toggle('active', isSignup);
    if (loginForm) loginForm.style.display = isSignup ? 'none' : 'block';
    if (signupForm) signupForm.style.display = isSignup ? 'block' : 'none';
    showAuthError('');
  }

  function enterAppAsUser(userObj) {
    state.user = userObj;
    loadUserScopedState();
    closeAuthScreen();
    renderAll();
  }

  function bindAuthEvents() {
    document.querySelectorAll('[data-auth-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setAuthMode(btn.getAttribute('data-auth-mode'));
      });
    });

    var loginForm = document.getElementById('login-form');
    if (loginForm && authApi) {
      loginForm.addEventListener('submit', function (ev) {
        ev.preventDefault();
        showAuthError('');
        var idVal = document.getElementById('login-id-input').value;
        var pwVal = document.getElementById('login-pw-input').value;
        authApi.login({ identifier: idVal, password: pwVal }).then(function (u) {
          loginForm.reset();
          enterAppAsUser(u);
          showToast('✅ እንኳን በደህና መጡ፣ ' + u.fullName + '!');
        }).catch(function (err) {
          showAuthError(err && err.message ? err.message : 'መግባት አልተቻለም።');
        });
      });
    }

    var signupForm = document.getElementById('signup-form');
    if (signupForm && authApi) {
      signupForm.addEventListener('submit', function (ev) {
        ev.preventDefault();
        showAuthError('');
        var nameVal = document.getElementById('signup-name-input').value;
        var idVal = document.getElementById('signup-id-input').value;
        var pwVal = document.getElementById('signup-pw-input').value;
        var roleRadio = signupForm.querySelector('input[name="signup-role"]:checked');
        var roleVal = roleRadio ? roleRadio.value : 'parent';
        authApi.signUp({ fullName: nameVal, identifier: idVal, password: pwVal, role: roleVal }).then(function (u) {
          signupForm.reset();
          enterAppAsUser(u);
          showToast('🎉 ምዝገባዎ ተሳክቷል! እንኳን ደህና መጡ፣ ' + u.fullName + '!');
        }).catch(function (err) {
          showAuthError(err && err.message ? err.message : 'መመዝገብ አልተቻለም።');
        });
      });
    }

    var guestBtn = document.getElementById('guest-continue-btn');
    if (guestBtn && authApi) {
      guestBtn.addEventListener('click', function () {
        var g = authApi.loginAsGuest();
        enterAppAsUser(g);
        showToast('👤 እንደ እንግዳ ገብተዋል።');
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    state.sidebarCollapsed = readSidebarCollapsedPref();
    bindGlobalEvents();
    var existing = authApi ? authApi.getCurrentUser() : null;
    if (existing) {
      enterAppAsUser(existing);
    } else {
      loadUserScopedState();
      renderAll();
      openAuthScreen('login');
    }
  });
})(window);
