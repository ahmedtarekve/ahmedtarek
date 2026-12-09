/* ============================================================
   Ahmed Tarek - site chat widget
   Self-contained: no libraries, no CDN, no API keys, no network
   calls. Every answer comes from the knowledge base below, scored
   against what the visitor typed. When nothing matches it says so
   instead of guessing.
   ============================================================ */
(function () {
  'use strict';

  /* ---------------------------------------------------------
     Ahmed's own answers for the two things the site never stated.
     Phrased as his standard practice, never as a promise for a
     specific project. Keep them as ranges and plain facts.
     --------------------------------------------------------- */
  var TURNAROUND = 'Usually 4 to 7 days for one video, depending on how complex it is. That is the standard range, not a promise for a specific project: the exact timeline is confirmed when Ahmed quotes your project.';
  var REVISIONS = 'Up to 3 revisions are included free with every video. Any revision beyond 3 is added to the invoice.';

  var CONFIG = {
    email: 'admin@ahmedtarekve.online',
    orderUrl: 'order.html',
    portfolioUrl: 'portfolio.html',
    storageKey: 'atChatHistory'
  };

  /* ---------------------------------------------------------
     Knowledge base
     terms: [word or phrase, weight]. Phrases are matched as-is.
     Weights: 4 = unmistakable, 3 = strong, 2 = supporting, 1 = weak.
     --------------------------------------------------------- */
  var KB = [
    {
      id: 'greeting',
      terms: [['hi', 3], ['hey', 3], ['hello', 3], ['yo', 3], ['salam', 3], ['good morning', 3], ['good evening', 3], ['are you there', 3]],
      reply: 'Hey. Ask me anything about the work: what I do, how a project runs, or how to start one.'
    },
    {
      id: 'services',
      terms: [['service', 4], ['offer', 3], ['what do you do', 4], ['what can you do', 4], ['help me with', 2], ['expertise', 3]],
      reply: 'Three things, and they stack: retention video editing, viral scriptwriting, and high-CTR thumbnails. Most clients take all three together, because the edit is only as strong as the hook and the packaging.'
    },
    {
      id: 'editing',
      terms: [['editing', 4], ['edit', 3], ['video', 2], ['retention', 3], ['pacing', 2], ['sound design', 3], ['long form', 3], ['longform', 3], ['shorts', 2], ['reels', 2], ['youtube', 2]],
      reply: 'Retention editing: cinematic pacing, clean visual storytelling, and sound design that holds people to the last second. Long-form and shorts both.'
    },
    {
      id: 'scripts',
      terms: [['scriptwriting', 4], ['script', 4], ['writing', 3], ['hook', 3], ['storytelling', 2], ['structure', 2], ['voiceover', 2]],
      reply: 'Scriptwriting built around the first three seconds: hooks, structure and pacing that push average view duration up instead of losing people at the intro.'
    },
    {
      id: 'thumbnails',
      terms: [['thumbnail', 4], ['ctr', 4], ['click through', 3], ['packaging', 3], ['cover image', 3], ['design', 2]],
      reply: 'Thumbnails made to stop the scroll: high contrast, one clear focal point, and a curiosity gap that lifts click-through rate.'
    },
    {
      id: 'package',
      terms: [['package', 4], ['bundle', 4], ['all three', 4], ['full stack', 4], ['everything together', 4], ['full production', 4]],
      reply: 'Full stack is video, script and thumbnail together, so the hook, the edit and the packaging all point the same way. That is how the channels I work with grow.'
    },
    {
      id: 'pricing',
      terms: [['price', 4], ['pricing', 4], ['cost', 4], ['how much', 6], ['rate', 3], ['charge', 3], ['expensive', 3], ['cheap', 3], ['budget', 3], ['fee', 3]],
      reply: 'No fixed prices. Every project is priced on its own: length, how much footage there is, and how much scripting and packaging you need. Send the brief and you get a real number.',
      cta: { label: 'Get a quote', href: 'order.html' }
    },
    {
      id: 'quote',
      terms: [['quote', 4], ['brief', 3], ['inquiry', 3], ['proposal', 3], ['hire', 3], ['get started', 3], ['how do i start', 4], ['how to start', 4], ['start a project', 4], ['work with you', 3], ['book you', 3], ['availability', 2]],
      reply: 'Two minutes: fill the short brief (name, email, WhatsApp, budget, what you need). You get back a tailored plan for your channel or brand.',
      cta: { label: 'Open the project form', href: 'order.html' }
    },
    {
      id: 'turnaround',
      terms: [['turnaround', 4], ['how long', 6], ['how much time', 9], ['how fast', 4], ['deadline', 3], ['delivery time', 3], ['when will it be ready', 4], ['how many days', 4], ['rush', 2], ['urgent', 2], ['timeline', 3], ['take', 2]],
      reply: TURNAROUND || 'I would rather not put a number on that. Timelines depend on how much footage there is and how much scripting is involved, so Ahmed confirms the exact turnaround on your brief.',
      cta: TURNAROUND ? null : { label: 'Ask on the brief', href: 'order.html' }
    },
    {
      id: 'revisions',
      terms: [['revision', 4], ['revise', 4], ['change', 4], ['rounds', 3], ['redo', 3], ['feedback', 2], ['edits included', 3]],
      reply: REVISIONS || 'I would rather not quote a revision policy I am not certain of. Put the question in your brief and Ahmed will tell you exactly what is included.',
      cta: REVISIONS ? null : { label: 'Ask on the brief', href: 'order.html' }
    },
    {
      id: 'payment',
      terms: [['payment', 4], ['pay', 3], ['paying', 3], ['paid', 3], ['instapay', 4], ['paypal', 4], ['usdt', 4], ['crypto', 3], ['bank transfer', 4], ['wire', 3], ['invoice', 3], ['deposit', 3], ['card', 2]],
      reply: 'InstaPay if you are in Egypt, PayPal or USDT if you are outside it. Payment details are set on the project before anything starts.'
    },
    {
      id: 'portfolio',
      terms: [['portfolio', 4], ['example', 4], ['sample', 4], ['showreel', 4], ['case study', 3], ['your work', 3], ['see the work', 3], ['previous work', 3], ['past work', 3], ['show me', 2], ['watch', 2]],
      reply: 'Featured edits are on the homepage, and the full portfolio is its own page with everything sorted by category.',
      cta: { label: 'See the portfolio', href: 'portfolio.html' }
    },
    {
      id: 'experience',
      terms: [['experience', 3], ['client', 3], ['worked with', 4], ['brand', 3], ['testimonial', 3], ['review', 4], ['trusted', 3], ['results', 2], ['track record', 3]],
      reply: '150+ projects delivered, 50M+ organic views, 98% client satisfaction. Channels like Minimind, Tradeify TV and Platinum Pace are on the client wall, and the reviews on the homepage are real client quotes.'
    },
    {
      id: 'contact',
      terms: [['contact', 4], ['email', 4], ['reach you', 4], ['whatsapp', 3], ['telegram', 3], ['discord', 2], ['call', 2], ['talk to you', 3], ['get in touch', 4], ['phone', 2], ['dm', 2]],
      reply: 'Email is ' + CONFIG.email + '. Or drop the brief in the project form and pick how you want to be reached: WhatsApp, email, Telegram, or a call.',
      cta: { label: 'Open the project form', href: 'order.html' }
    },
    {
      id: 'about',
      terms: [['who are you', 4], ['about you', 4], ['about ahmed', 4], ['your background', 4], ['what do you do for a living', 3], ['are you a freelancer', 3]],
      reply: 'Ahmed Tarek, retention-focused video editor and content strategist. I turn raw footage into videos people actually finish watching.'
    },
    {
      id: 'thanks',
      terms: [['thanks', 3], ['thank you', 3], ['appreciate it', 3], ['cheers', 2], ['perfect', 1], ['great', 1]],
      reply: 'Anytime. Anything else you want to know before you send the brief?'
    },
    {
      id: 'bye',
      terms: [['bye', 3], ['goodbye', 3], ['see you', 2], ['later', 1], ['that is all', 3], ['thats all', 3]],
      reply: 'Talk soon. The brief is on the project page whenever you are ready.'
    }
  ];

  /* ---------------------------------------------------------
     Matching
     --------------------------------------------------------- */
  function normalize(text) {
    return (' ' + String(text).toLowerCase().replace(/[^a-z0-9\s']/g, ' ').replace(/\s+/g, ' ').trim() + ' ');
  }

  function termScore(tokens, padded, term) {
    if (term.indexOf(' ') !== -1) {
      return padded.indexOf(' ' + term + ' ') !== -1 ? 1 : 0;
    }
    for (var i = 0; i < tokens.length; i++) {
      var tok = tokens[i];
      if (!tok) continue;
      if (tok === term) return 1;
      if (term.length >= 4 && tok.length >= 4 && tok.indexOf(term) === 0 && tok.length <= term.length + 3) return 0.9;
      if (tok.length >= 4 && term.indexOf(tok) === 0 && term.length <= tok.length + 3) return 0.8;
    }
    return 0;
  }

  function scoreIntent(intent, tokens, padded) {
    var score = 0;
    for (var i = 0; i < intent.terms.length; i++) {
      var pair = intent.terms[i];
      var hit = termScore(tokens, padded, pair[0]);
      if (hit) score += hit * pair[1];
    }
    return score;
  }

  function match(text) {
    var padded = normalize(text);
    var tokens = padded.trim() ? padded.trim().split(' ') : [];
    var best = null;
    var bestScore = 0;
    var bestIntent = null;
    for (var i = 0; i < KB.length; i++) {
      var s = scoreIntent(KB[i], tokens, padded);
      if (s > bestScore) {
        bestScore = s;
        bestIntent = KB[i];
      }
    }
    if (bestScore >= 3 && bestIntent) {
      best = {
        id: bestIntent.id,
        score: bestScore,
        reply: typeof bestIntent.reply === 'function' ? bestIntent.reply() : bestIntent.reply,
        cta: bestIntent.cta || null
      };
    }
    return best;
  }

  var FALLBACK = {
    id: 'fallback',
    reply: 'I do not want to guess at that one. Send it through the project form and Ahmed will answer it properly, or email ' + CONFIG.email + '.',
    cta: { label: 'Open the project form', href: 'order.html' }
  };

  function answerFor(text) {
    return match(text) || FALLBACK;
  }

  /* ---------------------------------------------------------
     Widget
     --------------------------------------------------------- */
  if (typeof document === 'undefined') {
    if (typeof module !== 'undefined' && module.exports) {
      module.exports = { match: match, answerFor: answerFor, KB: KB, FALLBACK: FALLBACK };
    }
    return;
  }

  var CHIPS = [
    { label: 'Services', intent: 'services' },
    { label: 'Pricing', intent: 'pricing' },
    { label: 'Turnaround', intent: 'turnaround' },
    { label: 'See my work', href: CONFIG.portfolioUrl },
    { label: 'Start a project', href: CONFIG.orderUrl }
  ];

  var els = {};
  var history = [];
  var busy = false;

  function el(tag, className, attrs) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (attrs) {
      for (var k in attrs) {
        if (Object.prototype.hasOwnProperty.call(attrs, k)) node.setAttribute(k, attrs[k]);
      }
    }
    return node;
  }

  function svgIcon(pathData, extra) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    if (extra) {
      for (var k in extra) svg.setAttribute(k, extra[k]);
    }
    var path = document.createElementNS(ns, 'path');
    path.setAttribute('d', pathData);
    svg.appendChild(path);
    return svg;
  }

  function build() {
    var root = el('div', 'at-chat', { id: 'atChat' });

    var launcher = el('button', 'at-chat-launcher', {
      id: 'atChatLauncher',
      type: 'button',
      'aria-label': 'Open chat',
      'aria-expanded': 'false',
      'aria-controls': 'atChatPanel'
    });
    var iconChat = svgIcon('M12 3c-4.97 0-9 3.36-9 7.5 0 2.04.98 3.89 2.56 5.23-.13 1.2-.55 2.5-1.4 3.62-.16.21.02.51.28.47 1.94-.3 3.36-1.1 4.3-1.76 1.02.28 2.11.44 3.26.44 4.97 0 9-3.36 9-7.5S16.97 3 12 3z', { class: 'at-chat-ico at-chat-ico-open', fill: 'currentColor' });
    var iconClose = svgIcon('M6 6l12 12M18 6L6 18', { class: 'at-chat-ico at-chat-ico-close', fill: 'none', stroke: 'currentColor', 'stroke-width': '2.2', 'stroke-linecap': 'round' });
    launcher.appendChild(iconChat);
    launcher.appendChild(iconClose);

    var panel = el('div', 'at-chat-panel', {
      id: 'atChatPanel',
      role: 'dialog',
      'aria-label': 'Chat with Ahmed Tarek',
      'aria-hidden': 'true'
    });

    var header = el('div', 'at-chat-header');
    var avatar = el('div', 'at-chat-avatar', { 'aria-hidden': 'true' });
    avatar.innerHTML = 'AT<span>.</span>';
    var heading = el('div', 'at-chat-heading');
    var title = el('p', 'at-chat-title');
    title.textContent = 'Ahmed Tarek';
    var sub = el('p', 'at-chat-sub');
    sub.textContent = 'Ask me anything about the work';
    heading.appendChild(title);
    heading.appendChild(sub);
    var closeBtn = el('button', 'at-chat-close', { type: 'button', 'aria-label': 'Close chat' });
    closeBtn.innerHTML = '&times;';
    header.appendChild(avatar);
    header.appendChild(heading);
    header.appendChild(closeBtn);

    var log = el('div', 'at-chat-log', {
      id: 'atChatLog',
      role: 'log',
      'aria-live': 'polite',
      'aria-label': 'Conversation'
    });

    var chips = el('div', 'at-chat-chips', { id: 'atChatChips' });

    var form = el('form', 'at-chat-form', { id: 'atChatForm' });
    var input = el('input', 'at-chat-input', {
      id: 'atChatInput',
      type: 'text',
      placeholder: 'Type your question...',
      autocomplete: 'off',
      maxlength: '300',
      'aria-label': 'Your message'
    });
    var send = el('button', 'at-chat-send', { type: 'submit', 'aria-label': 'Send message' });
    send.appendChild(svgIcon('M12 19V5M12 5l-6 6M12 5l6 6', { fill: 'none', stroke: 'currentColor', 'stroke-width': '2.2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }));
    form.appendChild(input);
    form.appendChild(send);

    panel.appendChild(header);
    panel.appendChild(log);
    panel.appendChild(chips);
    panel.appendChild(form);
    root.appendChild(launcher);
    root.appendChild(panel);
    document.body.appendChild(root);

    els.root = root;
    els.launcher = launcher;
    els.panel = panel;
    els.log = log;
    els.chips = chips;
    els.form = form;
    els.input = input;
    els.close = closeBtn;
  }

  function scrollLog() {
    els.log.scrollTop = els.log.scrollHeight;
  }

  function saveHistory() {
    try {
      sessionStorage.setItem(CONFIG.storageKey, JSON.stringify(history.slice(-40)));
    } catch (e) { /* storage blocked: the chat still works for this page view */ }
  }

  function loadHistory() {
    try {
      var raw = sessionStorage.getItem(CONFIG.storageKey);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      return Object.prototype.toString.call(parsed) === '[object Array]' ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function addMessage(role, text, cta, opts) {
    var wrap = el('div', 'at-chat-msg at-chat-msg-' + role);
    var bubble = el('div', 'at-chat-bubble');
    bubble.textContent = text;
    wrap.appendChild(bubble);
    if (cta && cta.href) {
      var link = el('a', 'at-chat-cta', { href: cta.href });
      link.textContent = cta.label;
      wrap.appendChild(link);
    }
    els.log.appendChild(wrap);
    scrollLog();
    if (!opts || !opts.skipSave) {
      history.push({ role: role, text: text, cta: cta || null });
      saveHistory();
    }
    return wrap;
  }

  function showTyping() {
    var wrap = el('div', 'at-chat-msg at-chat-msg-bot at-chat-typing-wrap');
    var bubble = el('div', 'at-chat-bubble at-chat-typing');
    bubble.setAttribute('aria-label', 'Typing');
    bubble.innerHTML = '<span></span><span></span><span></span>';
    wrap.appendChild(bubble);
    els.log.appendChild(wrap);
    scrollLog();
    return wrap;
  }

  function hideChips() {
    els.chips.classList.add('at-chat-chips-hidden');
  }

  function renderChips() {
    els.chips.innerHTML = '';
    CHIPS.forEach(function (chip) {
      var btn = el('button', 'at-chat-chip', { type: 'button' });
      btn.textContent = chip.label;
      btn.addEventListener('click', function () {
        if (chip.href) {
          window.location.href = chip.href;
          return;
        }
        ask(chip.label, chip.intent);
      });
      els.chips.appendChild(btn);
    });
  }

  function ask(text, forcedIntent) {
    if (busy) return;
    addMessage('user', text);
    hideChips();
    busy = true;
    var typing = showTyping();
    var answer = forcedIntent ? { reply: KB.filter(function (k) { return k.id === forcedIntent; })[0].reply, cta: KB.filter(function (k) { return k.id === forcedIntent; })[0].cta || null } : answerFor(text);
    if (typeof answer.reply === 'function') answer.reply = answer.reply();
    var delay = Math.min(1900, 550 + answer.reply.length * 9);
    window.setTimeout(function () {
      if (typing.parentNode) typing.parentNode.removeChild(typing);
      addMessage('bot', answer.reply, answer.cta);
      busy = false;
      if (isOpen()) els.input.focus();
    }, delay);
  }

  function isOpen() {
    return els.root.classList.contains('at-chat-open');
  }

  function open() {
    els.root.classList.add('at-chat-open');
    els.panel.setAttribute('aria-hidden', 'false');
    els.launcher.setAttribute('aria-expanded', 'true');
    els.launcher.setAttribute('aria-label', 'Close chat');
    window.setTimeout(function () { els.input.focus(); }, 120);
    scrollLog();
  }

  function close() {
    els.root.classList.remove('at-chat-open');
    els.panel.setAttribute('aria-hidden', 'true');
    els.launcher.setAttribute('aria-expanded', 'false');
    els.launcher.setAttribute('aria-label', 'Open chat');
    els.launcher.focus();
  }

  function restore() {
    history = loadHistory();
    if (!history.length) {
      addMessage('bot', 'Hey, I am Ahmed\'s assistant. Ask me anything about the work: services, how pricing works, turnaround, or how to start a project.', null, { skipSave: false });
      return;
    }
    history.forEach(function (m) {
      addMessage(m.role, m.text, m.cta, { skipSave: true });
    });
    // Only drop the quick replies once the visitor has actually asked something,
    // so a reload does not lose them.
    for (var i = 0; i < history.length; i++) {
      if (history[i].role === 'user') {
        hideChips();
        break;
      }
    }
  }

  function init() {
    build();
    renderChips();
    restore();

    els.launcher.addEventListener('click', function () {
      if (isOpen()) close(); else open();
    });
    els.close.addEventListener('click', close);

    els.form.addEventListener('submit', function (e) {
      e.preventDefault();
      var text = els.input.value.trim();
      if (!text) return;
      els.input.value = '';
      ask(text);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isOpen()) {
        e.stopPropagation();
        close();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.ATChat = { match: match, answerFor: answerFor, open: function () { if (!isOpen()) open(); }, close: function () { if (isOpen()) close(); } };
})();
