(function (global) {
  'use strict';

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Allows only safe inline formatting tags (<u>, <b>, <strong>, <br>, <sup>, <sub>)
  function safeRichHtml(str) {
    var escaped = escapeHtml(str);
    return escaped
      .replace(/&lt;u&gt;([\s\S]*?)&lt;\/u&gt;/gi, '<u>$1</u>')
      .replace(/&lt;b&gt;([\s\S]*?)&lt;\/b&gt;/gi, '<b>$1</b>')
      .replace(/&lt;strong&gt;([\s\S]*?)&lt;\/strong&gt;/gi, '<strong>$1</strong>')
      .replace(/&lt;sup&gt;([\s\S]*?)&lt;\/sup&gt;/gi, '<sup>$1</sup>')
      .replace(/&lt;sub&gt;([\s\S]*?)&lt;\/sub&gt;/gi, '<sub>$1</sub>')
      .replace(/&lt;br\s*\/?&gt;/gi, '<br>');
  }

  function normalizeText(val) {
    return String(val || '')
      .trim()
      .toLowerCase()
      .replace(/\s+/g, ' ');
  }

  // Stores active quiz attempt state per chapter in memory for the current session
  var quizStates = {};

  function getOrCreateState(chapterId) {
    if (!quizStates[chapterId]) {
      quizStates[chapterId] = {
        tf: {},
        matching: {},
        mcq: {},
        sa: {},
        saParentCheck: {},
        saRevealed: {},
        translationsOpen: {},
        submitted: false
      };
    }
    return quizStates[chapterId];
  }

  function renderTranslationToggle(itemId, amText, state) {
    if (!amText) return '';
    var isOpen = !!state.translationsOpen[itemId];
    return (
      '<div>' +
        '<button type="button" class="bilingual-toggle-btn" data-toggle-tr="' + escapeHtml(itemId) + '">' +
          (isOpen ? '🌐 የአማርኛ ትርጉም ደብቅ' : '🌐 የአማርኛ ትርጉም አሳይ') +
        '</button>' +
        '<div class="am-translation-box' + (isOpen ? ' open' : '') + '">' +
          '<strong>የአማርኛ ትርጉም፡</strong> ' + safeRichHtml(amText) +
        '</div>' +
      '</div>'
    );
  }

  function checkShortAnswer(item, userVal, state) {
    if (state.saParentCheck[item.id] === true) return true;
    if (state.saParentCheck[item.id] === false) return false;
    var normalized = normalizeText(userVal);
    if (!normalized || !item.acceptableAnswers || !item.acceptableAnswers.length) return null;
    for (var i = 0; i < item.acceptableAnswers.length; i++) {
      var target = normalizeText(item.acceptableAnswers[i]);
      if (!target) continue;
      // Whole-word match only: "1" must not accept "10", but "3 ሺህ" still accepts "3".
      if (normalized === target) return true;
      var idx = normalized.indexOf(target);
      while (idx !== -1) {
        var before = idx === 0 ? '' : normalized.charAt(idx - 1);
        var after = normalized.charAt(idx + target.length);
        var isWordChar = function (ch) { return /[0-9A-Za-z\u1200-\u137F]/.test(ch); };
        if ((!before || !isWordChar(before)) && (!after || !isWordChar(after))) return true;
        idx = normalized.indexOf(target, idx + 1);
      }
    }
    return false;
  }

  function computeScore(part3, state) {
    var total = 0;
    var earned = 0;

    (part3.trueFalse || []).forEach(function (q) {
      total += 1;
      if (state.tf[q.id] === q.answer) earned += 1;
    });

    if (part3.matching && part3.matching.columnA) {
      part3.matching.columnA.forEach(function (item) {
        total += 1;
        if (state.matching[item.id] === item.correctMatch) earned += 1;
      });
    }

    (part3.multipleChoice || []).forEach(function (q) {
      total += 1;
      if (state.mcq[q.id] === q.answer) earned += 1;
    });

    (part3.shortAnswer || []).forEach(function (item) {
      total += 1;
      var res = checkShortAnswer(item, state.sa[item.id], state);
      if (res === true) earned += 1;
    });

    var pct = total > 0 ? Math.round((earned / total) * 100) : 0;
    return { earned: earned, total: total, pct: pct };
  }

  function renderExam(container, chapter, options) {
    var opts = options || {};
    var answersHidden = !!opts.answersHidden;
    var isBilingual = !!opts.isBilingual;
    var part3 = chapter && chapter.part3 ? chapter.part3 : null;

    if (!part3) {
      container.innerHTML = '<div class="study-card"><p>ለዚህ ምዕራፍ ፈተና ገና አልተዘጋጀም።</p></div>';
      return;
    }

    var state = getOrCreateState(chapter.id);
    var html = [];

    // Header & Instructions
    html.push(
      '<div class="study-card">' +
        '<div class="exam-toolbar">' +
          '<div>' +
            '<h2 style="margin-bottom:4px;">' + escapeHtml(part3.title || 'የምዕራፉ ሙሉ ፈተና') + '</h2>' +
            '<p style="margin-bottom:0;color:var(--ink-secondary);">' +
              safeRichHtml(part3.instructions || 'ሁሉንም ክፍሎች ከሠሩ በኋላ «ፈተናውን አርም እና ውጤት አሳይ» የሚለውን ይጫኑ።') +
            '</p>' +
          '</div>' +
          '<button type="button" class="tool-btn" data-exam-reset="1">🔄 ፈተናውን እንደገና ጀምር</button>' +
        '</div>' +
      '</div>'
    );

    // Score Banner when submitted
    if (state.submitted) {
      var score = computeScore(part3, state);
      var bannerClass = score.pct >= 75 ? 'excellent' : 'needs-review';
      var praise = score.pct >= 80
        ? 'በጣም ጎበዝ! ሁሉንም ማለት ይቻላል በትክክል ሠርተዋል።'
        : score.pct >= 50
          ? 'ጥሩ ሙከራ ነው! በቀይ የተመለከቱትን ጥያቄዎች ማብራሪያ ከልጁ ጋር ይከልሱ።'
          : 'ክለሳ ያስፈልጋል! ከክፍል 1 እና ክፍል 2 እንደገና አንብባችሁ ሞክሩ።';

      html.push(
        '<div class="score-banner ' + bannerClass + '">' +
          '<div>' +
            '<div class="score-number">ውጤት፡ ' + score.earned + ' / ' + score.total + ' (' + score.pct + '%)</div>' +
            '<div>' + escapeHtml(praise) + '</div>' +
          '</div>' +
          '<button type="button" class="tool-btn" data-exam-reset="1">🔄 ድጋሚ ሞክር</button>' +
        '</div>'
      );
    }

    // Optional Reading Passages
    if (part3.passages && part3.passages.length) {
      part3.passages.forEach(function (p) {
        html.push(
          '<div class="block-story">' +
            '<h3 style="margin-bottom:6px;">📖 ' + escapeHtml(p.title || 'ምንባብ') + '</h3>' +
            '<p style="margin-bottom:8px;">' + safeRichHtml(p.text) + '</p>' +
            renderTranslationToggle('passage-' + p.id, p.amTranslation, state) +
          '</div>'
        );
      });
    }

    // Section 1: True / False
    if (part3.trueFalse && part3.trueFalse.length) {
      html.push('<div class="exam-section">');
      html.push('<h3 class="exam-section-title">ክፍል 1፡ እውነት ወይም ሐሰት (' + part3.trueFalse.length + ' ጥያቄዎች)</h3>');

      var trueLabel = isBilingual ? 'True (እውነት)' : 'እውነት';
      var falseLabel = isBilingual ? 'False (ሐሰት)' : 'ሐሰት';

      part3.trueFalse.forEach(function (q) {
        var userAns = state.tf[q.id];
        var isAnswered = userAns === true || userAns === false;
        var isCorrect = state.submitted && userAns === q.answer;
        var isWrong = state.submitted && userAns !== q.answer;
        var cardCls = 'question-card' + (isCorrect ? ' graded-correct' : (isWrong ? ' graded-wrong' : ''));

        var trueCls = 'tf-btn';
        var falseCls = 'tf-btn';
        if (state.submitted) {
          if (q.answer === true) trueCls += ' correct-choice';
          else if (userAns === true) trueCls += ' wrong-choice';
          if (q.answer === false) falseCls += ' correct-choice';
          else if (userAns === false) falseCls += ' wrong-choice';
        } else {
          if (userAns === true) trueCls += ' selected';
          if (userAns === false) falseCls += ' selected';
        }

        html.push('<div class="' + cardCls + '">');
        html.push('<div class="question-stem">' + safeRichHtml(q.statement || q.text || '') + '</div>');
        html.push(renderTranslationToggle(q.id, q.amTranslation, state));
        html.push(
          '<div class="tf-options">' +
            '<button type="button" class="' + trueCls + '" data-tf-id="' + escapeHtml(q.id) + '" data-tf-val="true">' + escapeHtml(trueLabel) + '</button>' +
            '<button type="button" class="' + falseCls + '" data-tf-id="' + escapeHtml(q.id) + '" data-tf-val="false">' + escapeHtml(falseLabel) + '</button>' +
          '</div>'
        );

        if (state.submitted || !answersHidden) {
          var badge = state.submitted
            ? (isCorrect ? '✅ ትክክል' : (isAnswered ? '❌ ስህተት' : '⚠️ አልተመለሰም'))
            : '🔑 የወላጅ መልስ';
          html.push(
            '<div class="explanation-box">' +
              '<strong>' + badge + ' — ትክክለኛው መልስ፡ ' + escapeHtml(q.answer ? trueLabel : falseLabel) + '</strong>' +
              (q.explanation ? '<div><em>ለምን ትክክል ሆነ?</em> ' + safeRichHtml(q.explanation) + '</div>' : '') +
            '</div>'
          );
        }
        html.push('</div>');
      });
      html.push('</div>');
    }

    // Section 2: Matching
    if (part3.matching && part3.matching.columnA && part3.matching.columnA.length) {
      var m = part3.matching;
      html.push('<div class="exam-section">');
      html.push('<h3 class="exam-section-title">ክፍል 2፡ አምድ «ሀ» ከአምድ «ለ» ማዛመድ (' + m.columnA.length + ' ጥያቄዎች)</h3>');
      if (m.instruction || m.prompt) {
        html.push('<p style="margin-bottom:10px;">' + safeRichHtml(m.instruction || m.prompt) + '</p>');
      }
      html.push(renderTranslationToggle('matching-block', m.amTranslation, state));

      html.push('<div class="matching-grid">');
      html.push('<div class="matching-col"><strong>አምድ «ሀ»</strong><div style="margin-top:8px;">');
      m.columnA.forEach(function (item) {
        var chosen = state.matching[item.id] || '';
        var rowCls = 'matching-row';
        if (state.submitted) {
          rowCls += chosen === item.correctMatch ? ' graded-correct' : ' graded-wrong';
        }
        var selectOpts = '<option value="">ምረጥ</option>';
        (m.columnB || []).forEach(function (b) {
          selectOpts += '<option value="' + escapeHtml(b.letter) + '"' + (chosen === b.letter ? ' selected' : '') + '>' + escapeHtml(b.letter) + '</option>';
        });
        html.push(
          '<div class="' + rowCls + '">' +
            '<span>' + safeRichHtml(item.text) +
              (((state.submitted && chosen !== item.correctMatch) || !answersHidden)
                ? '<br><small style="color:var(--success);font-weight:700;">' + (answersHidden ? 'ትክክለኛው፡ ' : '🔑 መልስ፡ ') + escapeHtml(item.correctMatch) + '</small>'
                : '') +
            '</span>' +
            '<select class="matching-select" data-match-id="' + escapeHtml(item.id) + '" aria-label="መልስ ምረጥ">' + selectOpts + '</select>' +
          '</div>'
        );
      });
      html.push('</div></div>');

      html.push('<div class="matching-col"><strong>አምድ «ለ»</strong><div style="margin-top:8px;">');
      (m.columnB || []).forEach(function (b) {
        html.push(
          '<div class="matching-row">' +
            '<span><strong>' + escapeHtml(b.letter) + '.</strong> ' + safeRichHtml(b.text) + '</span>' +
          '</div>'
        );
      });
      html.push('</div></div>');
      html.push('</div>');

      if ((state.submitted || !answersHidden) && m.explanation) {
        html.push(
          '<div class="explanation-box">' +
            '<strong>የማዛመድ ማብራሪያ፡</strong> ' + safeRichHtml(m.explanation) +
          '</div>'
        );
      }
      html.push('</div>');
    }

    // Section 3: Multiple Choice
    if (part3.multipleChoice && part3.multipleChoice.length) {
      html.push('<div class="exam-section">');
      html.push('<h3 class="exam-section-title">ክፍል 3፡ ምርጫ (' + part3.multipleChoice.length + ' ጥያቄዎች)</h3>');

      part3.multipleChoice.forEach(function (q) {
        var userChoice = state.mcq[q.id] || '';
        var isCorrect = state.submitted && userChoice === q.answer;
        var isWrong = state.submitted && userChoice !== q.answer;
        var cardCls = 'question-card' + (isCorrect ? ' graded-correct' : (isWrong ? ' graded-wrong' : ''));

        html.push('<div class="' + cardCls + '">');
        html.push('<div class="question-stem">' + safeRichHtml(q.question) + '</div>');
        html.push(renderTranslationToggle(q.id, q.amTranslation, state));
        html.push('<div class="mcq-options">');

        (q.options || []).forEach(function (opt) {
          var isSelected = userChoice === opt.letter;
          var labelCls = 'mcq-option-label';
          if (state.submitted) {
            if (opt.letter === q.answer) labelCls += ' correct-choice';
            else if (isSelected) labelCls += ' wrong-choice';
          } else if (isSelected) {
            labelCls += ' selected';
          }

          html.push(
            '<label class="' + labelCls + '">' +
              '<input type="radio" name="mcq-' + escapeHtml(q.id) + '" value="' + escapeHtml(opt.letter) + '"' + (isSelected ? ' checked' : '') + ' data-mcq-id="' + escapeHtml(q.id) + '">' +
              '<span><strong>' + escapeHtml(opt.letter) + '.</strong> ' + safeRichHtml(opt.text) + '</span>' +
            '</label>'
          );
        });

        html.push('</div>');
        if (state.submitted || !answersHidden) {
          var mcqBadge = state.submitted
            ? (isCorrect ? '✅ ትክክል' : (userChoice ? '❌ ስህተት' : '⚠️ አልተመለሰም'))
            : '🔑 የወላጅ መልስ';
          html.push(
            '<div class="explanation-box">' +
              '<strong>' + mcqBadge + ' — ትክክለኛው መልስ፡ ' + escapeHtml(q.answer) + '</strong>' +
              (q.explanation ? '<div><em>ለምን ትክክል ሆነ?</em> ' + safeRichHtml(q.explanation) + '</div>' : '') +
            '</div>'
          );
        }
        html.push('</div>');
      });
      html.push('</div>');
    }

    // Section 4: Short Answer / Fill-in / Show-work
    if (part3.shortAnswer && part3.shortAnswer.length) {
      html.push('<div class="exam-section">');
      html.push('<h3 class="exam-section-title">ክፍል 4፡ ባዶ ቦታ መሙላት፣ አጭር መልስ እና አሠራር ማሳየት (' + part3.shortAnswer.length + ' ጥያቄዎች)</h3>');

      part3.shortAnswer.forEach(function (item) {
        var val = state.sa[item.id] || '';
        var autoRes = checkShortAnswer(item, val, state);
        var cardCls = 'question-card';
        if (state.submitted) {
          if (autoRes === true) cardCls += ' graded-correct';
          else if (autoRes === false || !val.trim()) cardCls += ' graded-wrong';
        }

        var isRevealed = state.submitted || !answersHidden || !!state.saRevealed[item.id];

        html.push('<div class="' + cardCls + '">');
        html.push('<div class="question-stem">' + safeRichHtml(item.prompt || item.question || '') + '</div>');
        html.push(renderTranslationToggle(item.id, item.amTranslation, state));

        if (item.type === 'showWork') {
          html.push(
            '<textarea class="short-answer-input" rows="3" placeholder="መልስዎን እና አሠራሩን እዚህ ይጻፉ..." data-sa-id="' + escapeHtml(item.id) + '">' +
              escapeHtml(val) +
            '</textarea>'
          );
        } else {
          html.push(
            '<input type="text" class="short-answer-input" placeholder="መልስዎን እዚህ ይጻፉ..." value="' + escapeHtml(val) + '" data-sa-id="' + escapeHtml(item.id) + '">'
          );
        }

        if (!answersHidden) {
          html.push(
            '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:6px;">' +
              '<button type="button" class="tool-btn" data-sa-reveal="' + escapeHtml(item.id) + '">' +
                (state.saRevealed[item.id] ? '🙈 መልሱን ደብቅ' : '💡 መልሱንና ማብራሪያውን አሳይ') +
              '</button>' +
              (state.submitted
                ? '<button type="button" class="tool-btn" data-sa-mark="' + escapeHtml(item.id) + '" data-mark-val="true">✓ ወላጅ፡ ትክክል ሠርቷል</button>' +
                  '<button type="button" class="tool-btn" data-sa-mark="' + escapeHtml(item.id) + '" data-mark-val="false">✗ ወላጅ፡ እንደገና ይሠራ</button>'
                : '') +
            '</div>'
          );
        } else if (state.submitted) {
          html.push(
            '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:6px;">' +
              '<button type="button" class="tool-btn" data-sa-mark="' + escapeHtml(item.id) + '" data-mark-val="true">✓ ወላጅ፡ ትክክል ሠርቷል</button>' +
              '<button type="button" class="tool-btn" data-sa-mark="' + escapeHtml(item.id) + '" data-mark-val="false">✗ ወላጅ፡ እንደገና ይሠራ</button>' +
            '</div>'
          );
        }

        if (isRevealed) {
          html.push('<div class="explanation-box">');
          html.push('<strong>🔑 ትክክለኛ መልስ፡</strong> ' + safeRichHtml(item.modelAnswer));
          if (item.steps && item.steps.length) {
            html.push('<ol style="margin:6px 0;padding-inline-start:20px;">');
            item.steps.forEach(function (st) {
              html.push('<li>' + safeRichHtml(st) + '</li>');
            });
            html.push('</ol>');
          }
          if (item.explanation) {
            html.push('<div><em>ማብራሪያ፡</em> ' + safeRichHtml(item.explanation) + '</div>');
          }
          html.push('</div>');
        }
        html.push('</div>');
      });
      html.push('</div>');
    }

    // Bottom Grade / Reset Bar
    html.push(
      '<div class="exam-bottom-actions">' +
        '<button type="button" class="tool-btn primary" data-exam-submit="1" style="min-height:46px;padding:10px 22px;font-size:1rem;">✅ ፈተናውን አርም እና ውጤት አሳይ</button>' +
        '<button type="button" class="tool-btn" data-exam-reset="1" style="min-height:46px;">🔄 ፈተናውን እንደገና ጀምር</button>' +
      '</div>'
    );

    container.innerHTML = html.join('');
    bindEvents(container, chapter, opts);
  }

  function bindEvents(container, chapter, opts) {
    var state = getOrCreateState(chapter.id);

    container.querySelectorAll('[data-tf-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var qid = btn.getAttribute('data-tf-id');
        var val = btn.getAttribute('data-tf-val') === 'true';
        state.tf[qid] = val;
        renderExam(container, chapter, opts);
      });
    });

    container.querySelectorAll('[data-match-id]').forEach(function (sel) {
      sel.addEventListener('change', function () {
        var mid = sel.getAttribute('data-match-id');
        state.matching[mid] = sel.value;
        if (state.submitted) renderExam(container, chapter, opts);
      });
    });

    container.querySelectorAll('[data-mcq-id]').forEach(function (inp) {
      inp.addEventListener('change', function () {
        var qid = inp.getAttribute('data-mcq-id');
        state.mcq[qid] = inp.value;
        renderExam(container, chapter, opts);
      });
    });

    container.querySelectorAll('[data-sa-id]').forEach(function (inp) {
      inp.addEventListener('input', function () {
        var qid = inp.getAttribute('data-sa-id');
        state.sa[qid] = inp.value;
      });
    });

    container.querySelectorAll('[data-sa-reveal]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var qid = btn.getAttribute('data-sa-reveal');
        state.saRevealed[qid] = !state.saRevealed[qid];
        renderExam(container, chapter, opts);
      });
    });

    container.querySelectorAll('[data-sa-mark]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var qid = btn.getAttribute('data-sa-mark');
        var val = btn.getAttribute('data-mark-val') === 'true';
        state.saParentCheck[qid] = val;
        renderExam(container, chapter, opts);
      });
    });

    container.querySelectorAll('[data-toggle-tr]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var tid = btn.getAttribute('data-toggle-tr');
        state.translationsOpen[tid] = !state.translationsOpen[tid];
        renderExam(container, chapter, opts);
      });
    });

    container.querySelectorAll('[data-exam-submit]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.submitted = true;
        var score = computeScore(chapter.part3, state);
        if (typeof opts.onSubmitScore === 'function') {
          try { opts.onSubmitScore(score, chapter); } catch (e) {}
        }
        renderExam(container, chapter, opts);
        container.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    container.querySelectorAll('[data-exam-reset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        quizStates[chapter.id] = {
          tf: {},
          matching: {},
          mcq: {},
          sa: {},
          saParentCheck: {},
          saRevealed: {},
          translationsOpen: {},
          submitted: false
        };
        renderExam(container, chapter, opts);
      });
    });
  }

  global.Grade3Quiz = {
    renderExam: renderExam,
    escapeHtml: escapeHtml,
    safeRichHtml: safeRichHtml
  };
})(window);
