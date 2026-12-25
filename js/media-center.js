(function (global) {
  'use strict';

  var ethLetters = ['ሀ', 'ለ', 'ሐ', 'መ', 'ሠ', 'ረ', 'ሰ', 'ሸ', 'ቀ', 'በ'];
  var activeObjectUrls = [];

  var mcState = {
    subTab: 'pdfs', // 'pdfs' | 'images' | 'exams'
    pdfSubjectFilter: 'all',
    pdfCategoryFilter: 'all',
    imgSubjectFilter: 'all',
    examSubjectFilter: 'all',
    pdfs: [],
    images: [],
    customItems: [],
    activeRunnerId: null, // custom exam/note being viewed/taken
    builderOpen: false,
    editingId: null,
    draft: null,
    lightboxIndex: -1,
    lightboxList: [],
    lightboxZoom: 1,
    activePdfUrl: null
  };

  function esc(str) {
    return global.Grade3Quiz ? global.Grade3Quiz.escapeHtml(str) : String(str || '');
  }

  function formatBytes(bytes) {
    var b = Number(bytes || 0);
    if (b < 1024) return b + ' B';
    if (b < 1024 * 1024) return (b / 1024).toFixed(1) + ' KB';
    return (b / (1024 * 1024)).toFixed(2) + ' MB';
  }

  function clearObjectUrls() {
    activeObjectUrls.forEach(function (u) {
      try { URL.revokeObjectURL(u); } catch (e) {}
    });
    activeObjectUrls = [];
  }

  function makeBlobUrl(blob) {
    if (!blob) return '';
    var u = URL.createObjectURL(blob);
    activeObjectUrls.push(u);
    return u;
  }

  function getSubjectChoices() {
    var list = [];
    if (global.GRADE3_APP && global.GRADE3_APP.getAllBooks) {
      global.GRADE3_APP.getAllBooks().forEach(function (b) {
        list.push({ id: b.id, name: b.title });
      });
    }
    list.push({ id: 'other', name: 'ሌላ / አዲስ ትምህርት' });
    return list;
  }

  function getSubjectName(subjectId, customName) {
    if (subjectId === 'other' && customName && customName.trim()) {
      return customName.trim();
    }
    var choices = getSubjectChoices();
    for (var i = 0; i < choices.length; i++) {
      if (choices[i].id === subjectId) return choices[i].name;
    }
    return customName || subjectId || 'አጠቃላይ';
  }

  function canManage(user) {
    if (!user) return false;
    return user.role === 'parent' || user.role === 'guest';
  }

  function createEmptyDraft() {
    return {
      id: null,
      title: '',
      subjectId: 'moral',
      customSubject: '',
      isBilingual: false,
      notesText: '',
      keyPointsText: '',
      attachedPdfId: '',
      attachedImageIds: [],
      tfList: [],
      matchList: [],
      matchExplanation: '',
      mcList: [],
      saList: []
    };
  }

  function itemToDraft(item) {
    var p3 = item.part3 || {};
    var tfList = (p3.trueFalse || []).map(function (q) {
      return {
        statement: q.statement || q.text || '',
        answer: q.answer === true,
        amTranslation: q.amTranslation || '',
        explanation: q.explanation || ''
      };
    });

    var matchList = [];
    var matchExplanation = '';
    if (p3.matching && p3.matching.columnA && p3.matching.columnB) {
      var bMap = {};
      p3.matching.columnB.forEach(function (b) { bMap[b.letter] = b.text; });
      p3.matching.columnA.forEach(function (a) {
        matchList.push({
          left: a.text || '',
          right: bMap[a.correctMatch] || ''
        });
      });
      matchExplanation = p3.matching.explanation || '';
    }

    var mcList = (p3.multipleChoice || []).map(function (q) {
      var opts = q.options || [];
      return {
        question: q.question || '',
        opt0: opts[0] ? opts[0].text : '',
        opt1: opts[1] ? opts[1].text : '',
        opt2: opts[2] ? opts[2].text : '',
        opt3: opts[3] ? opts[3].text : '',
        answerIdx: Math.max(0, opts.findIndex(function (o) { return o.letter === q.answer; })),
        amTranslation: q.amTranslation || '',
        explanation: q.explanation || ''
      };
    });

    var saList = (p3.shortAnswer || []).map(function (q) {
      return {
        prompt: q.prompt || q.question || '',
        type: q.type || 'shortAnswer',
        modelAnswer: q.modelAnswer || '',
        amTranslation: q.amTranslation || '',
        explanation: q.explanation || ''
      };
    });

    return {
      id: item.id,
      title: item.title || '',
      subjectId: item.subjectId || 'other',
      customSubject: item.subjectId === 'other' ? (item.subjectName || '') : '',
      isBilingual: !!item.isBilingual,
      notesText: item.notesText || '',
      keyPointsText: item.keyPointsText || '',
      attachedPdfId: item.attachedPdfId || '',
      attachedImageIds: Array.isArray(item.attachedImageIds) ? item.attachedImageIds.slice() : [],
      tfList: tfList,
      matchList: matchList,
      matchExplanation: matchExplanation,
      mcList: mcList,
      saList: saList
    };
  }

  function draftToCustomItem(draft, user) {
    var id = draft.id || global.Grade3VaultDB.generateId('cexam');
    var letters = draft.isBilingual ? ['A', 'B', 'C', 'D'] : ['ሀ', 'ለ', 'ሐ', 'መ'];
    var subjectName = getSubjectName(draft.subjectId, draft.customSubject);

    var trueFalse = draft.tfList
      .filter(function (x) { return String(x.statement || '').trim().length > 0; })
      .map(function (x, idx) {
        var obj = {
          id: id + '-tf-' + (idx + 1),
          statement: x.statement.trim(),
          answer: !!x.answer,
          explanation: (x.explanation || '').trim() || 'በወላጅ/አስተዳዳሪ የተዘጋጀ መልስ።'
        };
        if (x.amTranslation && x.amTranslation.trim()) obj.amTranslation = x.amTranslation.trim();
        return obj;
      });

    var cleanMatch = draft.matchList.filter(function (x) {
      return String(x.left || '').trim() && String(x.right || '').trim();
    });
    var matching = null;
    if (cleanMatch.length > 0) {
      var colB = cleanMatch.map(function (x, idx) {
        return { letter: ethLetters[idx] || String(idx + 1), text: x.right.trim() };
      });
      var colA = cleanMatch.map(function (x, idx) {
        return {
          id: id + '-m-' + (idx + 1),
          text: x.left.trim(),
          correctMatch: colB[idx].letter
        };
      });
      // Rotate column B display order by 1 so answers aren't trivially straight across
      var colBDisplay = colB.length > 1 ? colB.slice(1).concat([colB[0]]) : colB;
      matching = {
        instruction: 'በአምድ «ሀ» ያሉትን በአምድ «ለ» ካሉት ትክክለኛ መልሶች ጋር አዛምድ።',
        columnA: colA,
        columnB: colBDisplay,
        explanation: (draft.matchExplanation || '').trim() || 'እያንዳንዱን ጥንድ ከትክክለኛው ፍቺ ጋር አዛምድ።'
      };
    }

    var multipleChoice = draft.mcList
      .filter(function (x) { return String(x.question || '').trim().length > 0; })
      .map(function (x, idx) {
        var opts = [x.opt0, x.opt1, x.opt2, x.opt3].map(function (txt, oi) {
          return { letter: letters[oi], text: String(txt || '').trim() || '-' };
        });
        var ansIdx = Math.min(3, Math.max(0, Number(x.answerIdx || 0)));
        var obj = {
          id: id + '-mc-' + (idx + 1),
          question: x.question.trim(),
          options: opts,
          answer: letters[ansIdx],
          explanation: (x.explanation || '').trim() || 'በወላጅ/አስተዳዳሪ የተዘጋጀ ትክክለኛ ምርጫ።'
        };
        if (x.amTranslation && x.amTranslation.trim()) obj.amTranslation = x.amTranslation.trim();
        return obj;
      });

    var shortAnswer = draft.saList
      .filter(function (x) { return String(x.prompt || '').trim().length > 0; })
      .map(function (x, idx) {
        var obj = {
          id: id + '-sa-' + (idx + 1),
          prompt: x.prompt.trim(),
          type: x.type || 'shortAnswer',
          modelAnswer: (x.modelAnswer || '').trim() || '-',
          acceptableAnswers: (x.modelAnswer || '').trim() ? [x.modelAnswer.trim()] : [],
          explanation: (x.explanation || '').trim() || 'በወላጅ/አስተዳዳሪ የተዘጋጀ ናሙና መልስ።'
        };
        if (x.amTranslation && x.amTranslation.trim()) obj.amTranslation = x.amTranslation.trim();
        return obj;
      });

    var keyLines = String(draft.keyPointsText || '').split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean);
    var noteParas = String(draft.notesText || '').split(/\r?\n\s*\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean);

    var part1 = {
      objectives: keyLines.length ? keyLines : ['ይህን ብጁ የጥናት ኖት እና ፈተና በጥንቃቄ ማጥናትና መሥራት።'],
      mainTopics: [draft.title.trim()],
      keyTerms: [],
      examHighlights: keyLines
    };

    var part2 = {
      sections: noteParas.length
        ? [{
            heading: 'የጥናት ማስታወሻ (ኖት)',
            blocks: noteParas.map(function (p) { return { type: 'text', text: p }; })
          }]
        : [],
      reviewExercises: []
    };

    var totalQ = trueFalse.length + (matching ? matching.columnA.length : 0) + multipleChoice.length + shortAnswer.length;

    return {
      id: id,
      type: totalQ > 0 ? 'exam' : 'note',
      title: draft.title.trim(),
      subjectId: draft.subjectId,
      subjectName: subjectName,
      isBilingual: !!draft.isBilingual,
      notesText: draft.notesText || '',
      keyPointsText: draft.keyPointsText || '',
      attachedPdfId: draft.attachedPdfId || '',
      attachedImageIds: Array.isArray(draft.attachedImageIds) ? draft.attachedImageIds.slice() : [],
      questionCount: totalQ,
      part1: part1,
      part2: part2,
      part3: totalQ > 0 ? {
        title: draft.title.trim() + ' (' + totalQ + ' ጥያቄዎች)',
        instructions: 'ሁሉንም ጥያቄዎች ከሠሩ በኋላ «ፈተናውን አርም እና ውጤት አሳይ» የሚለውን ይጫኑ።',
        trueFalse: trueFalse,
        matching: matching,
        multipleChoice: multipleChoice,
        shortAnswer: shortAnswer
      } : null,
      createdAt: draft.id ? (draft.createdAt || Date.now()) : Date.now(),
      updatedAt: Date.now(),
      ownerId: user ? user.id : 'guest'
    };
  }

  function loadAllFromDb() {
    if (!global.Grade3VaultDB) {
      return Promise.resolve();
    }
    return Promise.all([
      global.Grade3VaultDB.getAllPdfs(),
      global.Grade3VaultDB.getAllImages(),
      global.Grade3VaultDB.getAllCustomItems()
    ]).then(function (res) {
      mcState.pdfs = res[0] || [];
      mcState.images = res[1] || [];
      mcState.customItems = res[2] || [];
    });
  }

  function renderSubjectOptions(selectedId, includeAll) {
    var html = [];
    if (includeAll) html.push('<option value="all">ሁሉም ትምህርቶች</option>');
    getSubjectChoices().forEach(function (s) {
      html.push('<option value="' + esc(s.id) + '"' + (selectedId === s.id ? ' selected' : '') + '>' + esc(s.name) + '</option>');
    });
    return html.join('');
  }

  function openPdfViewer(pdfItem) {
    var modal = document.getElementById('pdf-viewer-modal');
    var titleEl = document.getElementById('pdf-viewer-title');
    var frameEl = document.getElementById('pdf-viewer-frame');
    var dlBtn = document.getElementById('pdf-viewer-download');
    var newTabBtn = document.getElementById('pdf-viewer-newtab');
    if (!modal || !pdfItem || !pdfItem.blob) return;

    if (mcState.activePdfUrl) {
      try { URL.revokeObjectURL(mcState.activePdfUrl); } catch (e) {}
    }
    var url = URL.createObjectURL(pdfItem.blob);
    mcState.activePdfUrl = url;

    if (titleEl) titleEl.textContent = '📕 ' + pdfItem.title;
    if (frameEl) frameEl.src = url;
    if (dlBtn) {
      dlBtn.href = url;
      dlBtn.download = pdfItem.fileName || (pdfItem.title + '.pdf');
    }
    if (newTabBtn) {
      newTabBtn.href = url;
    }
    modal.classList.add('open');
  }

  function closePdfViewer() {
    var modal = document.getElementById('pdf-viewer-modal');
    var frameEl = document.getElementById('pdf-viewer-frame');
    if (modal) modal.classList.remove('open');
    if (frameEl) frameEl.src = 'about:blank';
    if (mcState.activePdfUrl) {
      try { URL.revokeObjectURL(mcState.activePdfUrl); } catch (e) {}
      mcState.activePdfUrl = null;
    }
  }

  function openLightbox(imagesList, startIdx) {
    var overlay = document.getElementById('image-lightbox');
    if (!overlay || !imagesList || !imagesList.length) return;
    mcState.lightboxList = imagesList;
    mcState.lightboxIndex = Math.max(0, Math.min(startIdx, imagesList.length - 1));
    mcState.lightboxZoom = 1;
    updateLightboxDom();
    overlay.classList.add('open');
  }

  function updateLightboxDom() {
    var item = mcState.lightboxList[mcState.lightboxIndex];
    if (!item) return;
    var titleEl = document.getElementById('lightbox-title');
    var imgEl = document.getElementById('lightbox-img');
    var zoomEl = document.getElementById('lightbox-zoom-label');
    var dlEl = document.getElementById('lightbox-download');
    var url = makeBlobUrl(item.blob);

    if (titleEl) {
      titleEl.textContent = item.title + ' (' + (mcState.lightboxIndex + 1) + '/' + mcState.lightboxList.length + ')' +
        (item.caption ? ' — ' + item.caption : '');
    }
    if (imgEl) {
      imgEl.src = url;
      imgEl.style.transform = 'scale(' + mcState.lightboxZoom + ')';
    }
    if (zoomEl) zoomEl.textContent = Math.round(mcState.lightboxZoom * 100) + '%';
    if (dlEl) {
      dlEl.href = url;
      dlEl.download = item.fileName || (item.title + '.png');
    }
  }

  function closeLightbox() {
    var overlay = document.getElementById('image-lightbox');
    if (overlay) overlay.classList.remove('open');
    mcState.lightboxIndex = -1;
  }

  function renderPdfsTab(user) {
    var allowEdit = canManage(user);
    var html = [];

    if (allowEdit) {
      html.push(
        '<div class="study-card">' +
          '<h2>📤 አዲስ ፒዲኤፍ (PDF) ጫን</h2>' +
          '<form id="pdf-upload-form">' +
            '<div class="media-form-grid">' +
              '<div class="form-group">' +
                '<label class="form-label" for="pdf-title-input">የፋይሉ ርዕስ *</label>' +
                '<input type="text" id="pdf-title-input" class="form-input" placeholder="ምሳሌ፡ የ2ኛ መንፈቅ የሒሳብ ወርክሽት" required>' +
              '</div>' +
              '<div class="form-group">' +
                '<label class="form-label" for="pdf-subject-select">የትምህርት ዓይነት</label>' +
                '<select id="pdf-subject-select" class="form-select">' + renderSubjectOptions('maths', false) + '</select>' +
              '</div>' +
              '<div class="form-group" id="pdf-custom-subj-wrap" style="display:none;">' +
                '<label class="form-label" for="pdf-custom-subj-input">የአዲሱ ትምህርት ስም</label>' +
                '<input type="text" id="pdf-custom-subj-input" class="form-input" placeholder="ምሳሌ፡ ፈረንሳይኛ / ሳይንስ ክለብ">' +
              '</div>' +
              '<div class="form-group">' +
                '<label class="form-label" for="pdf-cat-select">ምድብ</label>' +
                '<select id="pdf-cat-select" class="form-select">' +
                  '<option value="መጽሐፍ">📘 መጽሐፍ</option>' +
                  '<option value="ኖት">📝 ኖት / ወርክሽት</option>' +
                  '<option value="ፈተና">📋 የፈተና ወረቀት</option>' +
                '</select>' +
              '</div>' +
              '<div class="form-group">' +
                '<label class="form-label" for="pdf-file-input">የPDF ፋይል ምረጥ *</label>' +
                '<input type="file" id="pdf-file-input" class="form-input" accept="application/pdf,.pdf" required>' +
              '</div>' +
            '</div>' +
            '<button type="submit" class="tool-btn primary">⬆️ ፒዲኤፉን ጫን እና አስቀምጥ</button>' +
          '</form>' +
        '</div>'
      );
    } else {
      html.push('<div class="block-callout"><strong>🎓 የተማሪ እይታ፡</strong> በወላጅ/አስተዳዳሪ የተጫኑ ፒዲኤፎችን ማንበብና ማውረድ ይችላሉ። አዲስ ፋይል ለመጫን በወላጅ/አስተዳዳሪ መለያ ይግቡ።</div>');
    }

    var filtered = mcState.pdfs.filter(function (p) {
      if (mcState.pdfSubjectFilter !== 'all' && p.subjectId !== mcState.pdfSubjectFilter) return false;
      if (mcState.pdfCategoryFilter !== 'all' && p.category !== mcState.pdfCategoryFilter) return false;
      return true;
    });

    html.push(
      '<div class="study-card">' +
        '<div class="media-filter-bar">' +
          '<h2 style="margin:0;flex:1;">📚 የተጫኑ ፒዲኤፎች (' + filtered.length + ')</h2>' +
          '<select id="pdf-filter-subj" class="form-select" style="width:auto;min-width:170px;">' + renderSubjectOptions(mcState.pdfSubjectFilter, true) + '</select>' +
          '<select id="pdf-filter-cat" class="form-select" style="width:auto;min-width:140px;">' +
            '<option value="all"' + (mcState.pdfCategoryFilter === 'all' ? ' selected' : '') + '>ሁሉም ምድቦች</option>' +
            '<option value="መጽሐፍ"' + (mcState.pdfCategoryFilter === 'መጽሐፍ' ? ' selected' : '') + '>መጽሐፍ</option>' +
            '<option value="ኖት"' + (mcState.pdfCategoryFilter === 'ኖት' ? ' selected' : '') + '>ኖት</option>' +
            '<option value="ፈተና"' + (mcState.pdfCategoryFilter === 'ፈተና' ? ' selected' : '') + '>ፈተና</option>' +
          '</select>' +
        '</div>'
    );

    if (filtered.length === 0) {
      html.push('<p style="color:var(--ink-muted);margin-bottom:0;">እስካሁን የተጫነ የPDF ፋይል የለም። ከላይ ካለው ቅጽ አዲስ መጽሐፍ፣ ኖት ወይም ፈተና መጫን ይችላሉ።</p>');
    } else {
      html.push('<div class="media-cards-grid">');
      filtered.forEach(function (p) {
        var dlUrl = makeBlobUrl(p.blob);
        html.push(
          '<article class="media-item-card">' +
            '<div>' +
              '<div style="display:flex;justify-content:space-between;gap:6px;margin-bottom:6px;">' +
                '<span class="status-badge ready">' + esc(p.category || 'ኖት') + '</span>' +
                '<span style="font-size:0.76rem;color:var(--ink-muted);">' + esc(formatBytes(p.size)) + '</span>' +
              '</div>' +
              '<h3 style="margin-bottom:4px;font-size:1rem;">📕 ' + esc(p.title) + '</h3>' +
              '<div style="font-size:0.82rem;color:var(--ink-secondary);">ትምህርት፡ ' + esc(p.subjectName || '') + '</div>' +
              '<div style="font-size:0.76rem;color:var(--ink-muted);">' + esc(p.fileName || '') + '</div>' +
            '</div>' +
            '<div class="media-card-actions">' +
              '<button type="button" class="tool-btn primary" data-open-pdf="' + esc(p.id) + '">📖 ክፈት</button>' +
              '<a class="tool-btn" href="' + dlUrl + '" download="' + esc(p.fileName || (p.title + '.pdf')) + '" style="text-decoration:none;">⬇️ አውርድ</a>' +
              (allowEdit ? '<button type="button" class="tool-btn" data-del-pdf="' + esc(p.id) + '" style="color:var(--error);">🗑️</button>' : '') +
            '</div>' +
          '</article>'
        );
      });
      html.push('</div>');
    }
    html.push('</div>');
    return html.join('');
  }

  function renderImagesTab(user) {
    var allowEdit = canManage(user);
    var html = [];

    if (allowEdit) {
      html.push(
        '<div class="study-card">' +
          '<h2>📸 ምስል / ፎቶ ጫን (JPG, PNG, WEBP — አንድ ወይም ብዙ ፎቶ በአንድ ጊዜ)</h2>' +
          '<form id="img-upload-form">' +
            '<div class="media-form-grid">' +
              '<div class="form-group">' +
                '<label class="form-label" for="img-title-input">የምስሉ ርዕስ *</label>' +
                '<input type="text" id="img-title-input" class="form-input" placeholder="ምሳሌ፡ የአማርኛ ፈተና ገጽ / የደብተር ኖት" required>' +
              '</div>' +
              '<div class="form-group">' +
                '<label class="form-label" for="img-subject-select">የትምህርት ዓይነት</label>' +
                '<select id="img-subject-select" class="form-select">' + renderSubjectOptions('amharic', false) + '</select>' +
              '</div>' +
              '<div class="form-group" id="img-custom-subj-wrap" style="display:none;">' +
                '<label class="form-label" for="img-custom-subj-input">የአዲሱ ትምህርት ስም</label>' +
                '<input type="text" id="img-custom-subj-input" class="form-input" placeholder="የትምህርቱ ስም">' +
              '</div>' +
              '<div class="form-group">' +
                '<label class="form-label" for="img-caption-input">አጭር ማስታወሻ (አማራጭ)</label>' +
                '<input type="text" id="img-caption-input" class="form-input" placeholder="ምሳሌ፡ የ2ኛ መንፈቅ ፈተና ገጽ 1–2">' +
              '</div>' +
              '<div class="form-group">' +
                '<label class="form-label" for="img-file-input">ፎቶ(ዎች) ምረጥ *</label>' +
                '<input type="file" id="img-file-input" class="form-input" accept="image/jpeg,image/png,image/webp,image/*" multiple required>' +
              '</div>' +
            '</div>' +
            '<button type="submit" class="tool-btn primary">⬆️ ፎቶ(ዎቹን) ጫን</button>' +
          '</form>' +
        '</div>'
      );
    } else {
      html.push('<div class="block-callout"><strong>🎓 የተማሪ እይታ፡</strong> የተጫኑ ፎቶዎችን በመጫን አጉልተው ማየት ይችላሉ።</div>');
    }

    var filtered = mcState.images.filter(function (im) {
      if (mcState.imgSubjectFilter !== 'all' && im.subjectId !== mcState.imgSubjectFilter) return false;
      return true;
    });

    html.push(
      '<div class="study-card">' +
        '<div class="media-filter-bar">' +
          '<h2 style="margin:0;flex:1;">🖼️ የተጫኑ ፎቶዎች ጋለሪ (' + filtered.length + ')</h2>' +
          '<select id="img-filter-subj" class="form-select" style="width:auto;min-width:180px;">' + renderSubjectOptions(mcState.imgSubjectFilter, true) + '</select>' +
        '</div>'
    );

    if (filtered.length === 0) {
      html.push('<p style="color:var(--ink-muted);margin-bottom:0;">እስካሁን የተጫነ ምስል የለም። በስልክ የተነሱ የፈተና ወረቀቶችን ወይም የደብተር ገጾችን ከላይ መጫን ይችላሉ።</p>');
    } else {
      html.push('<div class="image-gallery-grid">');
      filtered.forEach(function (im, idx) {
        var thumbUrl = makeBlobUrl(im.blob);
        html.push(
          '<article class="gallery-card">' +
            '<button type="button" class="gallery-thumb-btn" data-open-lightbox="' + idx + '" title="አጉልተህ እይ">' +
              '<img src="' + thumbUrl + '" alt="' + esc(im.title) + '" loading="lazy">' +
            '</button>' +
            '<div class="gallery-meta">' +
              '<strong style="font-size:0.9rem;line-height:1.35;">' + esc(im.title) + '</strong>' +
              '<span style="font-size:0.78rem;color:var(--accent-dark);font-weight:700;">' + esc(im.subjectName || '') + '</span>' +
              (im.caption ? '<span style="font-size:0.78rem;color:var(--ink-muted);">' + esc(im.caption) + '</span>' : '') +
              '<div class="media-card-actions" style="margin-top:auto;">' +
                '<button type="button" class="tool-btn" data-open-lightbox="' + idx + '" style="padding:4px 9px;min-height:34px;">🔍 አጉላ</button>' +
                '<a class="tool-btn" href="' + thumbUrl + '" download="' + esc(im.fileName || (im.title + '.png')) + '" style="padding:4px 9px;min-height:34px;text-decoration:none;">⬇️</a>' +
                (allowEdit ? '<button type="button" class="tool-btn" data-del-img="' + esc(im.id) + '" style="padding:4px 9px;min-height:34px;color:var(--error);">🗑️</button>' : '') +
              '</div>' +
            '</div>' +
          '</article>'
        );
      });
      html.push('</div>');
    }
    html.push('</div>');
    return html.join('');
  }

  function renderBuilderForm() {
    var d = mcState.draft || createEmptyDraft();
    var letters = d.isBilingual ? ['A', 'B', 'C', 'D'] : ['ሀ', 'ለ', 'ሐ', 'መ'];
    var html = [];

    html.push('<div class="study-card">');
    html.push(
      '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;">' +
        '<h2 style="margin:0;">' + (d.id ? '✏️ ፈተናውን / ኖቱን አስተካክል' : '➕ አዲስ ፈተና እና ኖት ፍጠር') + '</h2>' +
        '<button type="button" class="tool-btn" id="builder-cancel-btn">✕ ዝጋ</button>' +
      '</div>'
    );

    html.push('<div class="media-form-grid">');
    html.push(
      '<div class="form-group">' +
        '<label class="form-label">የፈተናው / የኖቱ ርዕስ *</label>' +
        '<input type="text" id="b-title" class="form-input" value="' + esc(d.title) + '" placeholder="ምሳሌ፡ የሒሳብ 2ኛ ዙር ልምምድ ፈተና">' +
      '</div>' +
      '<div class="form-group">' +
        '<label class="form-label">የትምህርት ዓይነት</label>' +
        '<select id="b-subject" class="form-select">' + renderSubjectOptions(d.subjectId, false) + '</select>' +
      '</div>' +
      '<div class="form-group" id="b-custom-subj-wrap" style="' + (d.subjectId === 'other' ? '' : 'display:none;') + '">' +
        '<label class="form-label">የአዲሱ ትምህርት ስም</label>' +
        '<input type="text" id="b-custom-subj" class="form-input" value="' + esc(d.customSubject) + '" placeholder="የትምህርቱ ስም">' +
      '</div>'
    );
    html.push('</div>');

    html.push(
      '<label class="modal-checkbox-row" style="margin-bottom:10px;">' +
        '<input type="checkbox" id="b-bilingual"' + (d.isBilingual ? ' checked' : '') + '>' +
        '<span>ባለሁለት ቋንቋ ፈተና ነው (English/Arabic + የአማርኛ ትርጉም ሳጥን አካትት)</span>' +
      '</label>'
    );

    // Optional Study Note & Key Points
    html.push(
      '<div class="media-form-grid">' +
        '<div class="form-group">' +
          '<label class="form-label">ዋና ዋና ነጥቦች (እያንዳንዱን ነጥብ በአዲስ መስመር ጻፍ — አማራጭ)</label>' +
          '<textarea id="b-keypoints" class="form-textarea" placeholder="ነጥብ 1&#10;ነጥብ 2">' + esc(d.keyPointsText) + '</textarea>' +
        '</div>' +
        '<div class="form-group">' +
          '<label class="form-label">የጥናት ማስታወሻ / ኖት (አማራጭ)</label>' +
          '<textarea id="b-notes" class="form-textarea" placeholder="ሙሉ የጥናት ማብራሪያ እዚህ ይጻፉ...">' + esc(d.notesText) + '</textarea>' +
        '</div>' +
      '</div>'
    );

    // Attachments (PDF + Images)
    html.push('<div class="builder-q-box">');
    html.push('<strong>📎 ተዛማጅ ፒዲኤፍ ወይም ፎቶ አያይዝ (አማራጭ)</strong>');
    html.push(
      '<div class="form-group" style="margin-top:8px;">' +
        '<label class="form-label">የተጫነ ፒዲኤፍ ምረጥ</label>' +
        '<select id="b-attach-pdf" class="form-select">' +
          '<option value="">— ምንም ፒዲኤፍ አልተያያዘም —</option>' +
          mcState.pdfs.map(function (p) {
            return '<option value="' + esc(p.id) + '"' + (d.attachedPdfId === p.id ? ' selected' : '') + '>📕 ' + esc(p.title) + ' (' + esc(p.subjectName) + ')</option>';
          }).join('') +
        '</select>' +
      '</div>'
    );
    if (mcState.images.length > 0) {
      html.push('<div class="form-label">የተጫኑ ፎቶዎችን ምረጥ፦</div><div class="attach-pills">');
      mcState.images.forEach(function (im) {
        var checked = d.attachedImageIds.indexOf(im.id) !== -1;
        html.push(
          '<label class="attach-check-pill">' +
            '<input type="checkbox" data-b-attach-img="' + esc(im.id) + '"' + (checked ? ' checked' : '') + '>' +
            '<span>🖼️ ' + esc(im.title) + '</span>' +
          '</label>'
        );
      });
      html.push('</div>');
    } else {
      html.push('<div style="font-size:0.82rem;color:var(--ink-muted);">ፎቶዎችን ለማያያዝ መጀመሪያ በ«ምስል / ፎቶ» ታብ ውስጥ ፎቶ ይጫኑ።</div>');
    }
    html.push('</div>');

    // 1. True / False Builder
    html.push('<div class="builder-q-box">');
    html.push(
      '<div class="builder-q-head">' +
        '<strong>1. እውነት ወይም ሐሰት (' + d.tfList.length + ')</strong>' +
        '<button type="button" class="tool-btn" id="b-add-tf">+ ጥያቄ ጨምር</button>' +
      '</div>'
    );
    d.tfList.forEach(function (q, i) {
      html.push(
        '<div style="border-top:1px solid var(--border);padding-top:10px;margin-top:10px;">' +
          '<div class="builder-q-head"><span>ጥያቄ #' + (i + 1) + '</span><button type="button" class="tool-btn" data-b-del-tf="' + i + '" style="padding:3px 9px;min-height:32px;color:var(--error);">✕ አጥፋ</button></div>' +
          '<div class="form-group"><input type="text" class="form-input" data-b-tf="statement" data-idx="' + i + '" value="' + esc(q.statement) + '" placeholder="የእውነት/ሐሰት ዓረፍተ ነገር..."></div>' +
          '<div class="media-form-grid">' +
            '<div class="form-group"><select class="form-select" data-b-tf="answer" data-idx="' + i + '"><option value="true"' + (q.answer ? ' selected' : '') + '>ትክክለኛ መልስ፡ እውነት (True)</option><option value="false"' + (!q.answer ? ' selected' : '') + '>ትክክለኛ መልስ፡ ሐሰት (False)</option></select></div>' +
            '<div class="form-group"><input type="text" class="form-input" data-b-tf="explanation" data-idx="' + i + '" value="' + esc(q.explanation) + '" placeholder="ለምን ትክክል ሆነ? (ማብራሪያ)"></div>' +
            (d.isBilingual ? '<div class="form-group"><input type="text" class="form-input" data-b-tf="amTranslation" data-idx="' + i + '" value="' + esc(q.amTranslation) + '" placeholder="የአማርኛ ትርጉም (አማራጭ)"></div>' : '') +
          '</div>' +
        '</div>'
      );
    });
    html.push('</div>');

    // 2. Matching Builder
    html.push('<div class="builder-q-box">');
    html.push(
      '<div class="builder-q-head">' +
        '<strong>2. አምድ «ሀ» ከአምድ «ለ» ማዛመድ (' + d.matchList.length + ' ጥንዶች)</strong>' +
        '<button type="button" class="tool-btn" id="b-add-match">+ ጥንድ ጨምር</button>' +
      '</div>'
    );
    d.matchList.forEach(function (pair, i) {
      html.push(
        '<div style="border-top:1px solid var(--border);padding-top:10px;margin-top:10px;">' +
          '<div class="builder-q-head"><span>ጥንድ #' + (i + 1) + '</span><button type="button" class="tool-btn" data-b-del-match="' + i + '" style="padding:3px 9px;min-height:32px;color:var(--error);">✕ አጥፋ</button></div>' +
          '<div class="media-form-grid">' +
            '<div class="form-group"><input type="text" class="form-input" data-b-match="left" data-idx="' + i + '" value="' + esc(pair.left) + '" placeholder="አምድ «ሀ» (ጥያቄ)"></div>' +
            '<div class="form-group"><input type="text" class="form-input" data-b-match="right" data-idx="' + i + '" value="' + esc(pair.right) + '" placeholder="አምድ «ለ» (ትክክለኛ ተዛማጅ መልስ)"></div>' +
          '</div>' +
        '</div>'
      );
    });
    if (d.matchList.length > 0) {
      html.push('<div class="form-group" style="margin-top:8px;"><input type="text" id="b-match-exp" class="form-input" value="' + esc(d.matchExplanation) + '" placeholder="የማዛመድ አጠቃላይ ማብራሪያ"></div>');
    }
    html.push('</div>');

    // 3. Multiple Choice Builder
    html.push('<div class="builder-q-box">');
    html.push(
      '<div class="builder-q-head">' +
        '<strong>3. ምርጫ (ሀ–መ / A–D) (' + d.mcList.length + ')</strong>' +
        '<button type="button" class="tool-btn" id="b-add-mc">+ ምርጫ ጨምር</button>' +
      '</div>'
    );
    d.mcList.forEach(function (q, i) {
      html.push(
        '<div style="border-top:1px solid var(--border);padding-top:10px;margin-top:10px;">' +
          '<div class="builder-q-head"><span>ምርጫ #' + (i + 1) + '</span><button type="button" class="tool-btn" data-b-del-mc="' + i + '" style="padding:3px 9px;min-height:32px;color:var(--error);">✕ አጥፋ</button></div>' +
          '<div class="form-group"><input type="text" class="form-input" data-b-mc="question" data-idx="' + i + '" value="' + esc(q.question) + '" placeholder="የምርጫው ጥያቄ..."></div>' +
          '<div class="media-form-grid">' +
            '<div class="form-group"><input type="text" class="form-input" data-b-mc="opt0" data-idx="' + i + '" value="' + esc(q.opt0) + '" placeholder="' + letters[0] + '. ምርጫ 1"></div>' +
            '<div class="form-group"><input type="text" class="form-input" data-b-mc="opt1" data-idx="' + i + '" value="' + esc(q.opt1) + '" placeholder="' + letters[1] + '. ምርጫ 2"></div>' +
            '<div class="form-group"><input type="text" class="form-input" data-b-mc="opt2" data-idx="' + i + '" value="' + esc(q.opt2) + '" placeholder="' + letters[2] + '. ምርጫ 3"></div>' +
            '<div class="form-group"><input type="text" class="form-input" data-b-mc="opt3" data-idx="' + i + '" value="' + esc(q.opt3) + '" placeholder="' + letters[3] + '. ምርጫ 4 (ወይም ሁሉም)"></div>' +
          '</div>' +
          '<div class="media-form-grid">' +
            '<div class="form-group"><select class="form-select" data-b-mc="answerIdx" data-idx="' + i + '">' +
              letters.map(function (lt, oi) {
                return '<option value="' + oi + '"' + (Number(q.answerIdx) === oi ? ' selected' : '') + '>ትክክለኛ መልስ፡ ' + lt + '</option>';
              }).join('') +
            '</select></div>' +
            '<div class="form-group"><input type="text" class="form-input" data-b-mc="explanation" data-idx="' + i + '" value="' + esc(q.explanation) + '" placeholder="ለምን ትክክል ሆነ? (ማብራሪያ)"></div>' +
            (d.isBilingual ? '<div class="form-group"><input type="text" class="form-input" data-b-mc="amTranslation" data-idx="' + i + '" value="' + esc(q.amTranslation) + '" placeholder="የአማርኛ ትርጉም (አማራጭ)"></div>' : '') +
          '</div>' +
        '</div>'
      );
    });
    html.push('</div>');

    // 4. Short Answer Builder
    html.push('<div class="builder-q-box">');
    html.push(
      '<div class="builder-q-head">' +
        '<strong>4. አጭር መልስ / ባዶ ቦታ / አሠራር (' + d.saList.length + ')</strong>' +
        '<button type="button" class="tool-btn" id="b-add-sa">+ ጥያቄ ጨምር</button>' +
      '</div>'
    );
    d.saList.forEach(function (q, i) {
      html.push(
        '<div style="border-top:1px solid var(--border);padding-top:10px;margin-top:10px;">' +
          '<div class="builder-q-head"><span>አጭር መልስ #' + (i + 1) + '</span><button type="button" class="tool-btn" data-b-del-sa="' + i + '" style="padding:3px 9px;min-height:32px;color:var(--error);">✕ አጥፋ</button></div>' +
          '<div class="form-group"><input type="text" class="form-input" data-b-sa="prompt" data-idx="' + i + '" value="' + esc(q.prompt) + '" placeholder="ጥያቄውን ወይም ባዶ ቦታውን ይጻፉ..."></div>' +
          '<div class="media-form-grid">' +
            '<div class="form-group"><select class="form-select" data-b-sa="type" data-idx="' + i + '"><option value="shortAnswer"' + (q.type === 'shortAnswer' ? ' selected' : '') + '>አጭር መልስ</option><option value="fillBlank"' + (q.type === 'fillBlank' ? ' selected' : '') + '>ባዶ ቦታ መሙላት</option><option value="showWork"' + (q.type === 'showWork' ? ' selected' : '') + '>አሠራር ማሳየት (ሒሳብ)</option></select></div>' +
            '<div class="form-group"><input type="text" class="form-input" data-b-sa="modelAnswer" data-idx="' + i + '" value="' + esc(q.modelAnswer) + '" placeholder="ትክክለኛ መልስ *"></div>' +
            '<div class="form-group"><input type="text" class="form-input" data-b-sa="explanation" data-idx="' + i + '" value="' + esc(q.explanation) + '" placeholder="ማብራሪያ"></div>' +
            (d.isBilingual ? '<div class="form-group"><input type="text" class="form-input" data-b-sa="amTranslation" data-idx="' + i + '" value="' + esc(q.amTranslation) + '" placeholder="የአማርኛ ትርጉም"></div>' : '') +
          '</div>' +
        '</div>'
      );
    });
    html.push('</div>');

    html.push(
      '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:14px;">' +
        '<button type="button" class="tool-btn primary" id="builder-save-btn" style="min-height:46px;padding:10px 22px;">💾 ፈተናውን / ኖቱን አስቀምጥ</button>' +
        '<button type="button" class="tool-btn" id="builder-cancel-btn2">ሰርዝ</button>' +
      '</div>'
    );
    html.push('</div>');
    return html.join('');
  }

  function renderCustomRunner(item, appHooks) {
    var html = [];
    html.push(
      '<div class="study-card">' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">' +
          '<div>' +
            '<span class="status-badge ready">' + esc(item.subjectName) + '</span>' +
            '<h2 style="margin:6px 0 2px;">' + esc(item.title) + '</h2>' +
            '<div style="font-size:0.84rem;color:var(--ink-muted);">ብጁ ' + (item.part3 ? 'ፈተና (' + item.questionCount + ' ጥያቄዎች)' : 'የጥናት ኖት') + '</div>' +
          '</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:8px;">' +
            '<button type="button" class="tool-btn primary" id="runner-print-btn">🖨️ አትም / PDF</button>' +
            '<button type="button" class="tool-btn" id="runner-back-btn">← ወደ ዝርዝር ተመለስ</button>' +
          '</div>' +
        '</div>' +
      '</div>'
    );

    // Attached PDF & Images
    var attPdf = item.attachedPdfId ? mcState.pdfs.find(function (p) { return p.id === item.attachedPdfId; }) : null;
    var attImgs = (item.attachedImageIds || []).map(function (id) {
      return mcState.images.find(function (im) { return im.id === id; });
    }).filter(Boolean);

    if (attPdf || attImgs.length > 0) {
      html.push('<div class="study-card"><h3>📎 የተያያዙ ፋይሎች</h3>');
      if (attPdf) {
        html.push(
          '<div style="margin-bottom:10px;">' +
            '<button type="button" class="tool-btn primary" data-open-pdf="' + esc(attPdf.id) + '">📕 የተያያዘውን ፒዲኤፍ ክፈት፡ ' + esc(attPdf.title) + '</button>' +
          '</div>'
        );
      }
      if (attImgs.length > 0) {
        html.push('<div class="image-gallery-grid">');
        attImgs.forEach(function (im, idx) {
          var u = makeBlobUrl(im.blob);
          html.push(
            '<article class="gallery-card">' +
              '<button type="button" class="gallery-thumb-btn" data-open-att-lightbox="' + idx + '">' +
                '<img src="' + u + '" alt="' + esc(im.title) + '">' +
              '</button>' +
              '<div class="gallery-meta"><strong style="font-size:0.85rem;">' + esc(im.title) + '</strong></div>' +
            '</article>'
          );
        });
        html.push('</div>');
      }
      html.push('</div>');
    }

    // Study Notes & Key Points
    if (item.keyPointsText && item.keyPointsText.trim()) {
      var lines = item.keyPointsText.split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean);
      html.push(
        '<div class="study-card">' +
          '<h3>📌 ዋና ዋና ነጥቦች</h3>' +
          '<ul style="padding-inline-start:22px;margin-bottom:0;">' +
            lines.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') +
          '</ul>' +
        '</div>'
      );
    }

    if (item.notesText && item.notesText.trim()) {
      html.push(
        '<div class="study-card">' +
          '<h3>📖 የጥናት ኖት (ማብራሪያ)</h3>' +
          '<p style="white-space:pre-line;margin-bottom:0;">' + esc(item.notesText) + '</p>' +
        '</div>'
      );
    }

    if (item.part3) {
      html.push('<div id="custom-exam-quiz-root"></div>');
    }

    return html.join('');
  }

  function renderExamsTab(user, appHooks) {
    var allowEdit = canManage(user);
    if (mcState.activeRunnerId) {
      var activeItem = mcState.customItems.find(function (x) { return x.id === mcState.activeRunnerId; });
      if (activeItem) return renderCustomRunner(activeItem, appHooks);
      mcState.activeRunnerId = null;
    }

    var html = [];
    if (mcState.builderOpen && allowEdit) {
      html.push(renderBuilderForm());
    } else if (allowEdit) {
      html.push(
        '<div class="study-card" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">' +
          '<div>' +
            '<h2 style="margin-bottom:4px;">📝 አዲስ ፈተና እና ኖት መጨመሪያ</h2>' +
            '<p style="margin-bottom:0;color:var(--ink-secondary);font-size:0.9rem;">በ4ቱም የጥያቄ ዓይነቶች (እውነት/ሐሰት፣ አዛምድ፣ ምርጫ እና አጭር መልስ) የራስዎን ፈተናና ኖት ፈጥረው ከፒዲኤፍ/ፎቶ ጋር አያይዘው ልጅዎን ያስፈትኑ።</p>' +
          '</div>' +
          '<button type="button" class="tool-btn primary" id="open-new-builder-btn" style="min-height:46px;">➕ አዲስ ፈተና / ኖት ፍጠር</button>' +
        '</div>'
      );
    } else {
      html.push('<div class="block-callout"><strong>🎓 የተማሪ እይታ፡</strong> በወላጅ/አስተዳዳሪ የተዘጋጁ ፈተናዎችን መሥራትና ኖቶችን ማንበብ ይችላሉ።</div>');
    }

    var filtered = mcState.customItems.filter(function (ci) {
      if (mcState.examSubjectFilter !== 'all' && ci.subjectId !== mcState.examSubjectFilter) return false;
      return true;
    });

    html.push(
      '<div class="study-card">' +
        '<div class="media-filter-bar">' +
          '<h2 style="margin:0;flex:1;">📋 የተፈጠሩ ፈተናዎችና ኖቶች (' + filtered.length + ')</h2>' +
          '<select id="exam-filter-subj" class="form-select" style="width:auto;min-width:180px;">' + renderSubjectOptions(mcState.examSubjectFilter, true) + '</select>' +
        '</div>'
    );

    if (filtered.length === 0) {
      html.push('<p style="color:var(--ink-muted);margin-bottom:0;">እስካሁን የተፈጠረ ብጁ ፈተና ወይም ኖት የለም። «➕ አዲስ ፈተና / ኖት ፍጠር» የሚለውን በመጫን የመጀመሪያውን ይፍጠሩ!</p>');
    } else {
      html.push('<div class="media-cards-grid">');
      filtered.forEach(function (ci) {
        var attCount = (ci.attachedPdfId ? 1 : 0) + (ci.attachedImageIds ? ci.attachedImageIds.length : 0);
        html.push(
          '<article class="media-item-card">' +
            '<div>' +
              '<div style="display:flex;justify-content:space-between;gap:6px;margin-bottom:6px;">' +
                '<span class="status-badge ready">' + esc(ci.subjectName) + '</span>' +
                '<span class="status-badge">' + (ci.questionCount ? ci.questionCount + ' ጥያቄዎች' : 'ኖት') + '</span>' +
              '</div>' +
              '<h3 style="margin-bottom:4px;font-size:1rem;">📝 ' + esc(ci.title) + '</h3>' +
              (attCount > 0 ? '<div style="font-size:0.8rem;color:var(--ink-muted);">📎 ' + attCount + ' የተያያዘ ፋይል</div>' : '') +
            '</div>' +
            '<div class="media-card-actions">' +
              '<button type="button" class="tool-btn primary" data-run-custom="' + esc(ci.id) + '">▶️ ጀምር / ክፈት</button>' +
              (allowEdit ? '<button type="button" class="tool-btn" data-edit-custom="' + esc(ci.id) + '">✏️ አስተካክል</button>' : '') +
              (allowEdit ? '<button type="button" class="tool-btn" data-del-custom="' + esc(ci.id) + '" style="color:var(--error);">🗑️</button>' : '') +
            '</div>' +
          '</article>'
        );
      });
      html.push('</div>');
    }
    html.push('</div>');
    return html.join('');
  }

  function syncDraftFromDom(container) {
    if (!mcState.draft) return;
    var d = mcState.draft;
    var el;
    if ((el = container.querySelector('#b-title'))) d.title = el.value;
    if ((el = container.querySelector('#b-subject'))) d.subjectId = el.value;
    if ((el = container.querySelector('#b-custom-subj'))) d.customSubject = el.value;
    if ((el = container.querySelector('#b-bilingual'))) d.isBilingual = el.checked;
    if ((el = container.querySelector('#b-keypoints'))) d.keyPointsText = el.value;
    if ((el = container.querySelector('#b-notes'))) d.notesText = el.value;
    if ((el = container.querySelector('#b-attach-pdf'))) d.attachedPdfId = el.value;
    if ((el = container.querySelector('#b-match-exp'))) d.matchExplanation = el.value;

    var imgIds = [];
    container.querySelectorAll('[data-b-attach-img]').forEach(function (chk) {
      if (chk.checked) imgIds.push(chk.getAttribute('data-b-attach-img'));
    });
    if (container.querySelectorAll('[data-b-attach-img]').length > 0) {
      d.attachedImageIds = imgIds;
    }

    container.querySelectorAll('[data-b-tf]').forEach(function (inp) {
      var idx = Number(inp.getAttribute('data-idx'));
      var field = inp.getAttribute('data-b-tf');
      if (d.tfList[idx]) d.tfList[idx][field] = field === 'answer' ? (inp.value === 'true') : inp.value;
    });
    container.querySelectorAll('[data-b-match]').forEach(function (inp) {
      var idx = Number(inp.getAttribute('data-idx'));
      var field = inp.getAttribute('data-b-match');
      if (d.matchList[idx]) d.matchList[idx][field] = inp.value;
    });
    container.querySelectorAll('[data-b-mc]').forEach(function (inp) {
      var idx = Number(inp.getAttribute('data-idx'));
      var field = inp.getAttribute('data-b-mc');
      if (d.mcList[idx]) d.mcList[idx][field] = field === 'answerIdx' ? Number(inp.value) : inp.value;
    });
    container.querySelectorAll('[data-b-sa]').forEach(function (inp) {
      var idx = Number(inp.getAttribute('data-idx'));
      var field = inp.getAttribute('data-b-sa');
      if (d.saList[idx]) d.saList[idx][field] = inp.value;
    });
  }

  function render(container, appHooks) {
    var hooks = appHooks || {};
    var user = hooks.getCurrentUser ? hooks.getCurrentUser() : null;
    clearObjectUrls();

    loadAllFromDb().then(function () {
      var html = [];
      html.push(
        '<section class="media-hero">' +
          '<h1>📂 የእኔ ፋይሎች እና ፈተና መጨመሪያ ማዕከል</h1>' +
          '<p>ፒዲኤፍ መጽሐፍትንና ወርክሽቶችን፣ የፈተና ወረቀት ፎቶዎችን እና በራስዎ የሚፈጥሯቸውን ፈተናዎችና ኖቶች በአስተማማኝ IndexedDB ማከማቻ ውስጥ ያለ ኢንተርኔት ያስቀምጡ።</p>' +
          '<p style="margin-top:10px;"><a class="tool-btn primary" href="https://share.gemini.google/vH1niS7oHUyw" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">✨ የGemini ጥናት ማገናኛ ክፈት</a></p>' +
        '</section>'
      );

      if (user && user.role === 'guest') {
        html.push(
          '<div class="block-callout warning" style="margin-bottom:14px;">' +
            '<strong>ℹ️ እንደ እንግዳ ገብተዋል፡</strong> የተጫኑ ፋይሎች በዚህ መሣሪያ ላይ ይቀመጣሉ። ለግል መለያና ሙሉ ቁጥጥር በ«ወላጅ / አስተዳዳሪ» መለያ መመዝገብ ይችላሉ።' +
          '</div>'
        );
      }

      html.push(
        '<div class="chapter-tabs" role="tablist">' +
          '<button type="button" class="tab-btn' + (mcState.subTab === 'pdfs' ? ' active' : '') + '" data-mc-tab="pdfs">📕 ፒዲኤፍ (' + mcState.pdfs.length + ')</button>' +
          '<button type="button" class="tab-btn' + (mcState.subTab === 'images' ? ' active' : '') + '" data-mc-tab="images">🖼️ ምስሎች (' + mcState.images.length + ')</button>' +
          '<button type="button" class="tab-btn' + (mcState.subTab === 'exams' ? ' active' : '') + '" data-mc-tab="exams">📝 ፈተና እና ኖት (' + mcState.customItems.length + ')</button>' +
        '</div>'
      );

      if (mcState.subTab === 'pdfs') html.push(renderPdfsTab(user));
      else if (mcState.subTab === 'images') html.push(renderImagesTab(user));
      else html.push(renderExamsTab(user, hooks));

      container.innerHTML = html.join('');
      bindMediaEvents(container, user, hooks);

      // If running a custom exam, mount Grade3Quiz right inside
      if (mcState.subTab === 'exams' && mcState.activeRunnerId) {
        var activeItem = mcState.customItems.find(function (x) { return x.id === mcState.activeRunnerId; });
        var quizRoot = container.querySelector('#custom-exam-quiz-root');
        if (activeItem && activeItem.part3 && quizRoot && global.Grade3Quiz) {
          global.Grade3Quiz.renderExam(quizRoot, activeItem, {
            answersHidden: hooks.getAnswersHidden ? hooks.getAnswersHidden() : true,
            isBilingual: !!activeItem.isBilingual,
            onSubmitScore: function (score) {
              if (hooks.onRecordScore) {
                hooks.onRecordScore({
                  bookId: 'custom',
                  bookTitle: activeItem.subjectName,
                  chapterId: activeItem.id,
                  chapterTitle: activeItem.title,
                  earned: score.earned,
                  total: score.total,
                  pct: score.pct
                });
              }
            }
          });
        }
      }
    }).catch(function (err) {
      container.innerHTML =
        '<div class="study-card"><div class="block-callout warning"><strong>⚠️ የማከማቻ ችግር፡</strong> ' +
        esc(err && err.message ? err.message : 'IndexedDB ማንበብ አልተቻለም።') + '</div></div>';
    });
  }

  function bindMediaEvents(container, user, hooks) {
    var notify = hooks.showToast || function () {};

    container.querySelectorAll('[data-mc-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        mcState.subTab = btn.getAttribute('data-mc-tab');
        mcState.activeRunnerId = null;
        render(container, hooks);
      });
    });

    // PDF Upload
    var pdfSubjSel = container.querySelector('#pdf-subject-select');
    var pdfCustomWrap = container.querySelector('#pdf-custom-subj-wrap');
    if (pdfSubjSel && pdfCustomWrap) {
      pdfSubjSel.addEventListener('change', function () {
        pdfCustomWrap.style.display = pdfSubjSel.value === 'other' ? '' : 'none';
      });
    }
    var pdfForm = container.querySelector('#pdf-upload-form');
    if (pdfForm) {
      pdfForm.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var title = container.querySelector('#pdf-title-input').value.trim();
        var subjId = pdfSubjSel.value;
        var customSubj = container.querySelector('#pdf-custom-subj-input').value.trim();
        var cat = container.querySelector('#pdf-cat-select').value;
        var fileInp = container.querySelector('#pdf-file-input');
        var file = fileInp && fileInp.files ? fileInp.files[0] : null;
        if (!title || !file) return;
        var rec = {
          id: global.Grade3VaultDB.generateId('pdf'),
          title: title,
          subjectId: subjId,
          subjectName: getSubjectName(subjId, customSubj),
          category: cat,
          fileName: file.name,
          size: file.size,
          mimeType: file.type || 'application/pdf',
          blob: file,
          createdAt: Date.now(),
          ownerId: user ? user.id : 'guest'
        };
        global.Grade3VaultDB.putPdf(rec).then(function () {
          notify('📕 ፒዲኤፉ በተሳካ ሁኔታ ተጭኗል!');
          render(container, hooks);
        });
      });
    }

    var pdfFilterSubj = container.querySelector('#pdf-filter-subj');
    if (pdfFilterSubj) {
      pdfFilterSubj.addEventListener('change', function () {
        mcState.pdfSubjectFilter = pdfFilterSubj.value;
        render(container, hooks);
      });
    }
    var pdfFilterCat = container.querySelector('#pdf-filter-cat');
    if (pdfFilterCat) {
      pdfFilterCat.addEventListener('change', function () {
        mcState.pdfCategoryFilter = pdfFilterCat.value;
        render(container, hooks);
      });
    }

    container.querySelectorAll('[data-open-pdf]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pid = btn.getAttribute('data-open-pdf');
        var item = mcState.pdfs.find(function (p) { return p.id === pid; });
        if (item) openPdfViewer(item);
      });
    });

    container.querySelectorAll('[data-del-pdf]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var pid = btn.getAttribute('data-del-pdf');
        if (!global.confirm('ይህን የPDF ፋይል መሰረዝ ይፈልጋሉ?')) return;
        global.Grade3VaultDB.deletePdf(pid).then(function () {
          notify('🗑️ ፒዲኤፉ ተሰርዟል።');
          render(container, hooks);
        });
      });
    });

    // Image Upload
    var imgSubjSel = container.querySelector('#img-subject-select');
    var imgCustomWrap = container.querySelector('#img-custom-subj-wrap');
    if (imgSubjSel && imgCustomWrap) {
      imgSubjSel.addEventListener('change', function () {
        imgCustomWrap.style.display = imgSubjSel.value === 'other' ? '' : 'none';
      });
    }
    var imgForm = container.querySelector('#img-upload-form');
    if (imgForm) {
      imgForm.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var titleBase = container.querySelector('#img-title-input').value.trim();
        var subjId = imgSubjSel.value;
        var customSubj = container.querySelector('#img-custom-subj-input').value.trim();
        var caption = container.querySelector('#img-caption-input').value.trim();
        var fileInp = container.querySelector('#img-file-input');
        var files = fileInp && fileInp.files ? Array.from(fileInp.files) : [];
        if (!titleBase || !files.length) return;
        var tasks = files.map(function (file, i) {
          return global.Grade3VaultDB.putImage({
            id: global.Grade3VaultDB.generateId('img') + i,
            title: files.length > 1 ? (titleBase + ' (' + (i + 1) + ')') : titleBase,
            subjectId: subjId,
            subjectName: getSubjectName(subjId, customSubj),
            caption: caption,
            fileName: file.name,
            size: file.size,
            mimeType: file.type || 'image/jpeg',
            blob: file,
            createdAt: Date.now() + i,
            ownerId: user ? user.id : 'guest'
          });
        });
        Promise.all(tasks).then(function () {
          notify('🖼️ ' + files.length + ' ፎቶ(ዎች) በተሳካ ሁኔታ ተጭነዋል!');
          render(container, hooks);
        });
      });
    }

    var imgFilterSubj = container.querySelector('#img-filter-subj');
    if (imgFilterSubj) {
      imgFilterSubj.addEventListener('change', function () {
        mcState.imgSubjectFilter = imgFilterSubj.value;
        render(container, hooks);
      });
    }

    var filteredImgs = mcState.images.filter(function (im) {
      return mcState.imgSubjectFilter === 'all' || im.subjectId === mcState.imgSubjectFilter;
    });
    container.querySelectorAll('[data-open-lightbox]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openLightbox(filteredImgs, Number(btn.getAttribute('data-open-lightbox')));
      });
    });

    container.querySelectorAll('[data-del-img]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var iid = btn.getAttribute('data-del-img');
        if (!global.confirm('ይህን ፎቶ መሰረዝ ይፈልጋሉ?')) return;
        global.Grade3VaultDB.deleteImage(iid).then(function () {
          notify('🗑️ ፎቶው ተሰርዟል።');
          render(container, hooks);
        });
      });
    });

    // Custom Exam / Note List & Builder
    var openNewBtn = container.querySelector('#open-new-builder-btn');
    if (openNewBtn) {
      openNewBtn.addEventListener('click', function () {
        mcState.draft = createEmptyDraft();
        mcState.draft.tfList.push({ statement: '', answer: true, amTranslation: '', explanation: '' });
        mcState.draft.mcList.push({ question: '', opt0: '', opt1: '', opt2: '', opt3: '', answerIdx: 0, amTranslation: '', explanation: '' });
        mcState.builderOpen = true;
        render(container, hooks);
      });
    }

    var examFilterSubj = container.querySelector('#exam-filter-subj');
    if (examFilterSubj) {
      examFilterSubj.addEventListener('change', function () {
        mcState.examSubjectFilter = examFilterSubj.value;
        render(container, hooks);
      });
    }

    container.querySelectorAll('[data-run-custom]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        mcState.activeRunnerId = btn.getAttribute('data-run-custom');
        mcState.builderOpen = false;
        render(container, hooks);
        global.scrollTo(0, 0);
      });
    });

    container.querySelectorAll('[data-edit-custom]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cid = btn.getAttribute('data-edit-custom');
        var item = mcState.customItems.find(function (x) { return x.id === cid; });
        if (!item) return;
        mcState.draft = itemToDraft(item);
        mcState.builderOpen = true;
        mcState.activeRunnerId = null;
        render(container, hooks);
      });
    });

    container.querySelectorAll('[data-del-custom]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cid = btn.getAttribute('data-del-custom');
        if (!global.confirm('ይህን ብጁ ፈተና / ኖት መሰረዝ ይፈልጋሉ?')) return;
        global.Grade3VaultDB.deleteCustomItem(cid).then(function () {
          notify('🗑️ ተሰርዟል።');
          render(container, hooks);
        });
      });
    });

    // Runner Back / Print / Attached Image Lightbox
    var runnerBack = container.querySelector('#runner-back-btn');
    if (runnerBack) {
      runnerBack.addEventListener('click', function () {
        mcState.activeRunnerId = null;
        render(container, hooks);
      });
    }
    var runnerPrint = container.querySelector('#runner-print-btn');
    if (runnerPrint) {
      runnerPrint.addEventListener('click', function () {
        var item = mcState.customItems.find(function (x) { return x.id === mcState.activeRunnerId; });
        if (item && hooks.onPrintCustomItem) {
          hooks.onPrintCustomItem(item);
        }
      });
    }
    if (mcState.activeRunnerId) {
      var activeItem = mcState.customItems.find(function (x) { return x.id === mcState.activeRunnerId; });
      if (activeItem) {
        var attImgs = (activeItem.attachedImageIds || []).map(function (id) {
          return mcState.images.find(function (im) { return im.id === id; });
        }).filter(Boolean);
        container.querySelectorAll('[data-open-att-lightbox]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            openLightbox(attImgs, Number(btn.getAttribute('data-open-att-lightbox')));
          });
        });
      }
    }

    // Builder Controls
    var bCancel1 = container.querySelector('#builder-cancel-btn');
    var bCancel2 = container.querySelector('#builder-cancel-btn2');
    [bCancel1, bCancel2].forEach(function (b) {
      if (b) {
        b.addEventListener('click', function () {
          mcState.builderOpen = false;
          mcState.draft = null;
          render(container, hooks);
        });
      }
    });

    var bSubj = container.querySelector('#b-subject');
    if (bSubj) {
      bSubj.addEventListener('change', function () {
        syncDraftFromDom(container);
        var w = container.querySelector('#b-custom-subj-wrap');
        if (w) w.style.display = bSubj.value === 'other' ? '' : 'none';
      });
    }

    var bBilingual = container.querySelector('#b-bilingual');
    if (bBilingual) {
      bBilingual.addEventListener('change', function () {
        syncDraftFromDom(container);
        render(container, hooks);
      });
    }

    var addTf = container.querySelector('#b-add-tf');
    if (addTf) {
      addTf.addEventListener('click', function () {
        syncDraftFromDom(container);
        mcState.draft.tfList.push({ statement: '', answer: true, amTranslation: '', explanation: '' });
        render(container, hooks);
      });
    }
    var addMatch = container.querySelector('#b-add-match');
    if (addMatch) {
      addMatch.addEventListener('click', function () {
        syncDraftFromDom(container);
        mcState.draft.matchList.push({ left: '', right: '' });
        render(container, hooks);
      });
    }
    var addMc = container.querySelector('#b-add-mc');
    if (addMc) {
      addMc.addEventListener('click', function () {
        syncDraftFromDom(container);
        mcState.draft.mcList.push({ question: '', opt0: '', opt1: '', opt2: '', opt3: '', answerIdx: 0, amTranslation: '', explanation: '' });
        render(container, hooks);
      });
    }
    var addSa = container.querySelector('#b-add-sa');
    if (addSa) {
      addSa.addEventListener('click', function () {
        syncDraftFromDom(container);
        mcState.draft.saList.push({ prompt: '', type: 'shortAnswer', modelAnswer: '', amTranslation: '', explanation: '' });
        render(container, hooks);
      });
    }

    container.querySelectorAll('[data-b-del-tf]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        syncDraftFromDom(container);
        mcState.draft.tfList.splice(Number(btn.getAttribute('data-b-del-tf')), 1);
        render(container, hooks);
      });
    });
    container.querySelectorAll('[data-b-del-match]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        syncDraftFromDom(container);
        mcState.draft.matchList.splice(Number(btn.getAttribute('data-b-del-match')), 1);
        render(container, hooks);
      });
    });
    container.querySelectorAll('[data-b-del-mc]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        syncDraftFromDom(container);
        mcState.draft.mcList.splice(Number(btn.getAttribute('data-b-del-mc')), 1);
        render(container, hooks);
      });
    });
    container.querySelectorAll('[data-b-del-sa]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        syncDraftFromDom(container);
        mcState.draft.saList.splice(Number(btn.getAttribute('data-b-del-sa')), 1);
        render(container, hooks);
      });
    });

    var saveBtn = container.querySelector('#builder-save-btn');
    if (saveBtn) {
      saveBtn.addEventListener('click', function () {
        syncDraftFromDom(container);
        if (!mcState.draft.title || !mcState.draft.title.trim()) {
          notify('⚠️ እባክዎ የፈተናውን ወይም የኖቱን ርዕስ ያስገቡ።');
          return;
        }
        var built = draftToCustomItem(mcState.draft, user);
        global.Grade3VaultDB.putCustomItem(built).then(function () {
          mcState.builderOpen = false;
          mcState.draft = null;
          notify('✅ «' + built.title + '» በተሳካ ሁኔታ ተቀምጧል!');
          render(container, hooks);
        });
      });
    }
  }

  function bindGlobalModals() {
    var pdfClose = document.getElementById('close-pdf-viewer-btn');
    var pdfModal = document.getElementById('pdf-viewer-modal');
    if (pdfClose) pdfClose.addEventListener('click', closePdfViewer);
    if (pdfModal) {
      pdfModal.addEventListener('click', function (ev) {
        if (ev.target === pdfModal) closePdfViewer();
      });
    }

    var lbClose = document.getElementById('lightbox-close-btn');
    var lbZoomIn = document.getElementById('lightbox-zoom-in');
    var lbZoomOut = document.getElementById('lightbox-zoom-out');
    var lbZoomReset = document.getElementById('lightbox-zoom-reset');
    var lbPrev = document.getElementById('lightbox-prev');
    var lbNext = document.getElementById('lightbox-next');

    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbZoomIn) {
      lbZoomIn.addEventListener('click', function () {
        mcState.lightboxZoom = Math.min(3, +(mcState.lightboxZoom + 0.25).toFixed(2));
        updateLightboxDom();
      });
    }
    if (lbZoomOut) {
      lbZoomOut.addEventListener('click', function () {
        mcState.lightboxZoom = Math.max(0.5, +(mcState.lightboxZoom - 0.25).toFixed(2));
        updateLightboxDom();
      });
    }
    if (lbZoomReset) {
      lbZoomReset.addEventListener('click', function () {
        mcState.lightboxZoom = 1;
        updateLightboxDom();
      });
    }
    if (lbPrev) {
      lbPrev.addEventListener('click', function () {
        if (!mcState.lightboxList.length) return;
        mcState.lightboxIndex = (mcState.lightboxIndex - 1 + mcState.lightboxList.length) % mcState.lightboxList.length;
        mcState.lightboxZoom = 1;
        updateLightboxDom();
      });
    }
    if (lbNext) {
      lbNext.addEventListener('click', function () {
        if (!mcState.lightboxList.length) return;
        mcState.lightboxIndex = (mcState.lightboxIndex + 1) % mcState.lightboxList.length;
        mcState.lightboxZoom = 1;
        updateLightboxDom();
      });
    }
  }

  global.Grade3MediaCenter = {
    render: render,
    bindGlobalModals: bindGlobalModals,
    setSubTab: function (tab) {
      mcState.subTab = tab || 'pdfs';
      mcState.activeRunnerId = null;
    }
  };
})(window);
