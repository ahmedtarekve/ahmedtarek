/* ============================================================
   Ahmed Tarek - site chat widget
   Self-contained: no libraries, no CDN, no API keys, no network
   calls. Every answer comes from the knowledge base below, scored
   against what the visitor typed. When nothing matches it says so
   instead of guessing, and hands the visitor a direct line.
   English and Arabic (Egyptian + MSA): the reply follows the
   language the visitor wrote in.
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
  var TURNAROUND_AR = 'عادة من 4 لـ 7 أيام للفيديو الواحد، على حسب تعقيده. ده المعدل المعتاد مش وعد لمشروع معيّن: المدة النهائية بتتأكد لما أحمد يحدد عرض السعر.';
  var REVISIONS_AR = 'تلات مراجعات مجانية مع كل فيديو. أي مراجعة زيادة عن التلاتة بتتضاف على الفاتورة.';

  var CONFIG = {
    email: 'admin@ahmedtarekve.online',
    orderUrl: 'order.html',
    portfolioUrl: 'portfolio.html',
    whatsapp: 'https://wa.me/1ahmedtarek1?s=p',
    telegram: 'https://t.me/ahmedtarek100',
    storageKey: 'atChatHistory'
  };

  /* ---------------------------------------------------------
     Knowledge base
     terms: [word or phrase, weight]. Phrases are matched as-is.
     ar: the same terms in Arabic, matched with Arabic prefix and
     suffix stripping so "بالعربي", "الأسعار" and "فيديوهات" hit.
     Weights: 4 = unmistakable, 3 = strong, 2 = supporting, 1 = weak.
     replyAr is the same answer in Egyptian Arabic.
     --------------------------------------------------------- */
  var KB = [
    {
      id: 'greeting',
      terms: [['hi', 3], ['hey', 3], ['hello', 3], ['yo', 3], ['salam', 3], ['good morning', 3], ['good evening', 3], ['are you there', 3]],
      ar: [['اهلا', 3], ['هلا', 3], ['هاي', 3], ['مرحبا', 3], ['سلام', 3], ['السلام عليكم', 4], ['صباح الخير', 3], ['مساء الخير', 3], ['ازيك', 3], ['انت موجود', 3]],
      reply: 'Hey. Ask me anything about the work: what I do, how a project runs, or how to start one.',
      replyAr: 'أهلاً بيك. اسألني أي حاجة عن الشغل: بعمل إيه، المشروع بيمشي إزاي، أو تبدأ منين.'
    },
    {
      id: 'services',
      terms: [['service', 4], ['offer', 3], ['what do you do', 4], ['what can you do', 4], ['help me with', 2], ['expertise', 3]],
      ar: [['خدمات', 4], ['بتقدم ايه', 4], ['بتعمل ايه', 4], ['بتشتغل ايه', 3], ['ايه اللي بتعمله', 4], ['تخصص', 3], ['بتقدم', 3], ['بتعمل', 2], ['مجال', 2], ['شغل', 2]],
      reply: 'Three things, and they stack: retention video editing, viral scriptwriting, and high-CTR thumbnails. Most clients take all three together, because the edit is only as strong as the hook and the packaging.',
      replyAr: 'تلات حاجات وبيشتغلوا مع بعض: مونتاج بيركّز على الاحتفاظ بالمشاهد، كتابة سكريبتات فيرال، وثمبنيلز عالية الـCTR. أغلب العملاء بياخدوا التلاتة مع بعض، لأن المونتاج لوحده مش أقوى من الهوك والتغليف.'
    },
    {
      id: 'editing',
      terms: [['editing', 4], ['edit', 3], ['video', 2], ['retention', 3], ['pacing', 2], ['sound design', 3], ['long form', 3], ['longform', 3], ['shorts', 2], ['reels', 2], ['youtube', 2]],
      ar: [['مونتاج', 4], ['مونتير', 3], ['فيديو', 2], ['صوت', 2], ['شورتس', 2], ['ريلز', 2], ['يوتيوب', 2], ['لونج', 2], ['مؤثرات', 2], ['احتفاظ', 3], ['قص', 2]],
      reply: 'Retention editing: cinematic pacing, clean visual storytelling, and sound design that holds people to the last second. Long-form and shorts both.',
      replyAr: 'مونتاج بيركّز على الاحتفاظ بالمشاهد: إيقاع سينمائي، حكي بصري نضيف، وتصميم صوت بيخلي الناس تكمّل لآخر ثانية. لونج فورم وشورتس الاتنين.'
    },
    {
      id: 'scripts',
      terms: [['scriptwriting', 4], ['script', 4], ['writing', 3], ['hook', 3], ['storytelling', 2], ['structure', 2], ['voiceover', 2]],
      ar: [['سكريبت', 4], ['سيناريو', 4], ['كتابه', 3], ['هوك', 3], ['قصه', 2], ['ستوري', 2], ['فويس اوفر', 2], ['هيكل', 2]],
      reply: 'Scriptwriting built around the first three seconds: hooks, structure and pacing that push average view duration up instead of losing people at the intro.',
      replyAr: 'كتابة سكريبت مبنية على أول تلات ثواني: هوكس وهيكل وإيقاع بيرفع متوسط وقت المشاهدة بدل ما الناس تمشي في المقدمة.'
    },
    {
      id: 'thumbnails',
      terms: [['thumbnail', 4], ['ctr', 4], ['click through', 3], ['packaging', 3], ['cover image', 3], ['design', 2]],
      ar: [['ثمبنيل', 4], ['مصغر', 4], ['غلاف', 3], ['تصميم', 2], ['باكنج', 2], ['كليك', 2]],
      reply: 'Thumbnails made to stop the scroll: high contrast, one clear focal point, and a curiosity gap that lifts click-through rate.',
      replyAr: 'ثمبنيلز معمولة توقف السكرول: تباين عالي، نقطة تركيز واحدة واضحة، وفجوة فضول بترفع نسبة الضغط (CTR).'
    },
    {
      id: 'package',
      terms: [['package', 4], ['bundle', 4], ['all three', 4], ['full stack', 4], ['everything together', 4], ['full production', 4]],
      ar: [['باكدج', 4], ['باقه', 4], ['كل الخدمات', 4], ['كله مع بعض', 4], ['فول برودكشن', 4], ['تلاته مع بعض', 3]],
      reply: 'Full stack is video, script and thumbnail together, so the hook, the edit and the packaging all point the same way. That is how the channels I work with grow.',
      replyAr: 'الباقة الكاملة يعني فيديو وسكريبت وثمبنيل مع بعض، فالهوك والمونتاج والتغليف كلهم في اتجاه واحد. ده اللي بيخلي القنوات اللي بشتغل معاها تكبر.'
    },
    {
      id: 'pricing',
      terms: [['price', 4], ['pricing', 4], ['cost', 4], ['how much', 6], ['rate', 3], ['charge', 3], ['expensive', 3], ['cheap', 3], ['budget', 3], ['fee', 3]],
      ar: [['سعر', 4], ['اسعار', 4], ['تكلفه', 4], ['تكاليف', 4], ['بكام', 6], ['كام', 3], ['فلوس', 3], ['مبلغ', 3], ['رخيص', 3], ['غالي', 3], ['ميزانيه', 3], ['قيمه', 2]],
      reply: 'No fixed prices. Every project is priced on its own: length, how much footage there is, and how much scripting and packaging you need. Send the brief and you get a real number.',
      replyAr: 'مفيش أسعار ثابتة. كل مشروع بيتسعّر لوحده: الطول، قد إيه فيه فوتاج، وقد إيه محتاج سكريبت وتغليف. ابعت البريّف وهتاخد رقم حقيقي.',
      cta: { label: 'Get a quote', href: 'order.html' },
      ctaAr: { label: 'اطلب سعر', href: 'order.html' }
    },
    {
      id: 'quote',
      terms: [['quote', 4], ['brief', 3], ['inquiry', 3], ['proposal', 3], ['hire', 3], ['get started', 3], ['how do i start', 4], ['how to start', 4], ['start a project', 4], ['work with you', 3], ['book you', 3], ['availability', 2]],
      ar: [['عرض سعر', 4], ['بريف', 3], ['استفسار', 3], ['اشتغل معاك', 3], ['ابدا مشروع', 4], ['ازاي ابدا', 4], ['احجز', 3], ['مشروع', 3], ['متاح', 2], ['طلب', 2]],
      reply: 'Two minutes: fill the short brief (name, email, WhatsApp, budget, what you need). You get back a tailored plan for your channel or brand.',
      replyAr: 'دقيقتين: املا البريّف القصير (الاسم، الإيميل، واتساب، الميزانية، ومحتاج إيه). هيرجعلك خطة مظبوطة لقناتك أو براندك.',
      cta: { label: 'Open the project form', href: 'order.html' },
      ctaAr: { label: 'افتح فورم المشروع', href: 'order.html' }
    },
    {
      id: 'turnaround',
      terms: [['turnaround', 4], ['how long', 6], ['how much time', 9], ['how fast', 4], ['deadline', 3], ['delivery time', 3], ['when will it be ready', 4], ['how many days', 4], ['rush', 2], ['urgent', 2], ['timeline', 3], ['take', 2]],
      ar: [['مده', 4], ['كام يوم', 4], ['بتاخد قد ايه', 4], ['قد ايه', 2], ['تسليم', 3], ['موعد', 3], ['امتي', 3], ['مستعجل', 2], ['بسرعه', 2], ['وقت', 2]],
      reply: TURNAROUND || 'I would rather not put a number on that. Timelines depend on how much footage there is and how much scripting is involved, so Ahmed confirms the exact turnaround on your brief.',
      replyAr: TURNAROUND_AR,
      cta: TURNAROUND ? null : { label: 'Ask on the brief', href: 'order.html' }
    },
    {
      id: 'revisions',
      terms: [['revision', 4], ['revise', 4], ['change', 4], ['rounds', 3], ['redo', 3], ['feedback', 2], ['edits included', 3]],
      ar: [['مراجعه', 4], ['تعديل', 4], ['تعديلات', 4], ['تغيير', 3], ['تغير', 3], ['ملاحظات', 2], ['ريفجن', 3]],
      reply: REVISIONS || 'I would rather not quote a revision policy I am not certain of. Put the question in your brief and Ahmed will tell you exactly what is included.',
      replyAr: REVISIONS_AR,
      cta: REVISIONS ? null : { label: 'Ask on the brief', href: 'order.html' }
    },
    {
      id: 'payment',
      terms: [['payment', 4], ['pay', 3], ['paying', 3], ['paid', 3], ['instapay', 4], ['paypal', 4], ['usdt', 4], ['crypto', 3], ['bank transfer', 4], ['wire', 3], ['invoice', 3], ['deposit', 3], ['card', 2]],
      ar: [['دفع', 4], ['ادفع', 4], ['فيزا', 3], ['انستا باي', 4], ['انستاباي', 4], ['باي بال', 4], ['تحويل', 3], ['بنك', 3], ['فاتوره', 3], ['عربون', 3], ['مقدم', 2], ['فودافون كاش', 4]],
      reply: 'InstaPay if you are in Egypt, PayPal or USDT if you are outside it. Payment details are set on the project before anything starts.',
      replyAr: 'InstaPay لو انت في مصر، وPayPal أو USDT لو برّه مصر. تفاصيل الدفع بتتحدد على المشروع قبل ما أي حاجة تبدأ.'
    },
    {
      id: 'portfolio',
      terms: [['portfolio', 4], ['example', 4], ['sample', 4], ['showreel', 4], ['case study', 3], ['your work', 3], ['see the work', 3], ['previous work', 3], ['past work', 3], ['show me', 2], ['watch', 2]],
      ar: [['بورتفوليو', 4], ['اعمالك', 4], ['شغلك', 3], ['نماذج', 4], ['امثله', 4], ['اعمال سابقه', 4], ['معرض', 3], ['فيديوهاتك', 3], ['شوف شغلك', 4]],
      reply: 'Featured edits are on the homepage, and the full portfolio is its own page with everything sorted by category.',
      replyAr: 'أحسن الشغل على الصفحة الرئيسية، والبورتفوليو الكامل صفحة لوحده وكل فيديو متصنّف بالكاتيجوري.',
      cta: { label: 'See the portfolio', href: 'portfolio.html' },
      ctaAr: { label: 'شوف البورتفوليو', href: 'portfolio.html' }
    },
    {
      id: 'experience',
      terms: [['experience', 3], ['client', 3], ['worked with', 4], ['brand', 3], ['testimonial', 3], ['review', 4], ['trusted', 3], ['results', 2], ['track record', 3]],
      ar: [['خبره', 3], ['عملاء', 3], ['اشتغلت مع', 4], ['براند', 3], ['تقييم', 4], ['نتايج', 2], ['سمعه', 2]],
      reply: '150+ projects delivered, 50M+ organic views, 98% client satisfaction. Channels like Minimind, Tradeify TV and Platinum Pace are on the client wall, and the reviews on the homepage are real client quotes.',
      replyAr: 'أكتر من 150 مشروع متسلّم، وأكتر من 50 مليون مشاهدة عضوية، و98% رضا عملاء. قنوات زي Minimind وTradeify TV وPlatinum Pace على حيطة العملاء، والتقييمات على الصفحة الرئيسية كلام عملاء حقيقي.'
    },
    {
      id: 'contact',
      terms: [['contact', 4], ['email', 4], ['reach you', 4], ['whatsapp', 3], ['telegram', 3], ['discord', 2], ['call', 2], ['talk to you', 3], ['get in touch', 4], ['phone', 2], ['dm', 2]],
      ar: [['تواصل', 4], ['ايميل', 4], ['اميل', 4], ['واتساب', 3], ['واتس', 3], ['تليجرام', 3], ['تلجرام', 3], ['كلمك', 3], ['رقمك', 3], ['تلفون', 2], ['موبايل', 2], ['ديسكورد', 2]],
      reply: 'Email is ' + CONFIG.email + '. Or drop the brief in the project form and pick how you want to be reached: WhatsApp, email, Telegram, or a call.',
      replyAr: 'الإيميل ' + CONFIG.email + '. أو حط البريّف في فورم المشروع واختار تحب نتواصل معاك إزاي: واتساب، إيميل، تليجرام، أو كول.',
      cta: { label: 'Open the project form', href: 'order.html' },
      ctaAr: { label: 'افتح فورم المشروع', href: 'order.html' }
    },
    {
      id: 'about',
      terms: [['who are you', 4], ['about you', 4], ['about ahmed', 4], ['your background', 4], ['what do you do for a living', 3], ['are you a freelancer', 3]],
      ar: [['انت مين', 4], ['مين احمد', 4], ['عن نفسك', 4], ['خلفيتك', 4], ['فريلانسر', 3], ['تعريف عنك', 4]],
      reply: 'Ahmed Tarek, retention-focused video editor and content strategist. I turn raw footage into videos people actually finish watching.',
      replyAr: 'أحمد طارق، مونتير فيديو وكاتب محتوى بيركّز على الاحتفاظ بالمشاهد. بحوّل الفوتاج الخام لفيديوهات الناس بتكملها لآخرها.'
    },
    {
      id: 'thanks',
      terms: [['thanks', 3], ['thank you', 3], ['appreciate it', 3], ['cheers', 2], ['perfect', 1], ['great', 1]],
      ar: [['شكرا', 3], ['متشكر', 3], ['تسلم', 3], ['ميرسي', 3], ['تمام', 1], ['جميل', 1]],
      reply: 'Anytime. Anything else you want to know before you send the brief?',
      replyAr: 'العفو. في أي حاجة تانية تحب تعرفها قبل ما تبعت البريّف؟'
    },
    {
      id: 'bye',
      terms: [['bye', 3], ['goodbye', 3], ['see you', 2], ['later', 1], ['that is all', 3], ['thats all', 3]],
      ar: [['باي', 3], ['مع السلامه', 3], ['خلاص كده', 3], ['كفايه كده', 3], ['سلام بقي', 2]],
      reply: 'Talk soon. The brief is on the project page whenever you are ready.',
      replyAr: 'هكلمك قريب. البريّف موجود على صفحة المشروع وقت ما تحب.'
    },
    {
      /* The one honest answer to "do you work in Arabic?": the widget
         can talk Arabic, but which language Ahmed edits in is his call,
         so the visitor gets a direct line instead of a guess. */
      id: 'language',
      terms: [['arabic', 4], ['in arabic', 4], ['language', 3], ['languages', 3], ['english', 2]],
      ar: [['عربي', 5], ['بالعربي', 5], ['العربي', 5], ['لغه', 3], ['لغات', 3], ['انجليزي', 3]],
      reply: 'I read and write Arabic fine, so ask me in either language. Which language Ahmed edits a video in is his call, not something I want to guess at: message him on WhatsApp or Telegram and he will answer straight away.',
      replyAr: 'أنا بفهم عربي عادي، وتقدر تسألني بالعربي أو بالإنجليزي. أما لغة الفيديوهات نفسها، دي حاجة أحمد يأكدها لك بنفسه، ومش هخمّن فيها: كلمه على واتساب أو تليجرام وهيرد عليك على طول.',
      direct: true
    }
  ];

  /* ---------------------------------------------------------
     Language and matching
     --------------------------------------------------------- */
  var AR_LETTER = /[\u0621-\u064A]/;
  var AR_MARKS = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;
  var AR_PREFIXES = ['وال', 'بال', 'كال', 'فال', 'وب', 'ول', 'لل', 'ال', 'ب', 'ل', 'و', 'ف', 'ك'];
  var AR_SUFFIXES = ['ها', 'هم', 'كم', 'نا', 'ات', 'ين', 'ون', 'يه', 'ه', 'ي'];

  function detectLang(text) {
    return AR_LETTER.test(String(text)) ? 'ar' : 'en';
  }

  function normalize(text) {
    var s = String(text).toLowerCase().replace(AR_MARKS, '');
    s = s.replace(/[أإآٱٲٳ]/g, 'ا').replace(/[ىئ]/g, 'ي').replace(/ؤ/g, 'و').replace(/ة/g, 'ه');
    s = s.replace(/گ/g, 'ك').replace(/ڤ/g, 'ف').replace(/پ/g, 'ب').replace(/چ/g, 'ج');
    s = s.replace(/[^a-z0-9\u0621-\u064a\s']/g, ' ').replace(/\s+/g, ' ').trim();
    return ' ' + s + ' ';
  }

  /* Arabic glues its prepositions and pronouns onto the word, so a term
     like "سعر" has to find "بالسعر" and "أسعارها". Strip the usual
     prefixes and suffixes and compare the stems both ways. */
  function arVariants(tok) {
    var out = [tok];
    var i, p, t;
    for (i = 0; i < AR_PREFIXES.length; i++) {
      p = AR_PREFIXES[i];
      if (tok.length - p.length >= 3 && tok.indexOf(p) === 0) out.push(tok.slice(p.length));
    }
    var base = out.slice();
    for (i = 0; i < base.length; i++) {
      t = base[i];
      for (var j = 0; j < AR_SUFFIXES.length; j++) {
        p = AR_SUFFIXES[j];
        if (t.length - p.length >= 3 && t.slice(-p.length) === p) out.push(t.slice(0, t.length - p.length));
      }
    }
    return out;
  }

  function arTokenHit(tok, term) {
    var vars = arVariants(tok);
    var i, v;
    /* An exact stem beats a loose one, so check every variant first:
       "لمشروعي" strips to "مشروع" and must score 1, not 0.9. */
    for (i = 0; i < vars.length; i++) {
      if (vars[i] === term) return 1;
    }
    for (i = 0; i < vars.length; i++) {
      v = vars[i];
      if (term.length >= 3 && v.indexOf(term) === 0) return 0.9;
      if (v.length >= 3 && term.indexOf(v) === 0) return 0.8;
      if (term.length >= 4 && v.indexOf(term) !== -1) return 0.85;
    }
    return 0;
  }

  function arTermScore(tokens, term) {
    var best = 0;
    var i, hit;
    if (term.indexOf(' ') !== -1) {
      var words = term.split(' ');
      var total = 0;
      for (var w = 0; w < words.length; w++) {
        best = 0;
        for (i = 0; i < tokens.length; i++) {
          hit = arTokenHit(tokens[i], words[w]);
          if (hit > best) best = hit;
        }
        if (!best) return 0;
        total += best;
      }
      return total / words.length;
    }
    for (i = 0; i < tokens.length; i++) {
      hit = arTokenHit(tokens[i], term);
      if (hit > best) best = hit;
    }
    return best;
  }

  function termScore(tokens, padded, term) {
    if (AR_LETTER.test(term)) return arTermScore(tokens, term);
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

  function scoreTerms(tokens, padded, list) {
    var score = 0;
    if (!list) return 0;
    for (var i = 0; i < list.length; i++) {
      var pair = list[i];
      var hit = termScore(tokens, padded, pair[0]);
      if (hit) score += hit * pair[1];
    }
    return score;
  }

  function scoreIntent(intent, tokens, padded) {
    /* English and Arabic terms are scored together: an Arabic question that
       drops in "CTR" still hits, and Latin text never matches Arabic terms,
       so the English scoring is unchanged. */
    return scoreTerms(tokens, padded, intent.terms) + scoreTerms(tokens, padded, intent.ar);
  }

  function pick(en, ar, lang) {
    var v = lang === 'ar' ? ar : en;
    if (v === undefined || v === null) v = en;
    return typeof v === 'function' ? v() : v;
  }

  /* ---------------------------------------------------------
     When the widget cannot answer: hand the visitor a direct line
     with their question already typed out.
     --------------------------------------------------------- */
  function prefill(question, lang) {
    var q = String(question || '').replace(/\s+/g, ' ').trim();
    if (q.length > 180) q = q.slice(0, 177) + '...';
    if (!q) {
      return lang === 'ar' ? 'أهلاً أحمد، كنت على موقعك وعندي سؤال.' : 'Hi Ahmed, I am on your site and I have a question.';
    }
    return lang === 'ar'
      ? 'أهلاً أحمد، كنت على موقعك وسألت المساعد بتاعك: "' + q + '" — ممكن تساعدني؟'
      : 'Hi Ahmed, I was on your site and asked your assistant: "' + q + '" Can you help?';
  }

  function contactLinks(question, lang) {
    var enc = encodeURIComponent(prefill(question, lang));
    return [
      { label: lang === 'ar' ? 'واتساب' : 'WhatsApp', href: CONFIG.whatsapp + '&text=' + enc, external: true, kind: 'wa' },
      { label: lang === 'ar' ? 'تليجرام' : 'Telegram', href: CONFIG.telegram + '?text=' + enc, external: true, kind: 'tg' },
      { label: lang === 'ar' ? 'فورم المشروع' : 'Project form', href: CONFIG.orderUrl, kind: 'form' }
    ];
  }

  function match(text) {
    var padded = normalize(text);
    var tokens = padded.trim() ? padded.trim().split(' ') : [];
    var lang = detectLang(text);
    var bestScore = 0;
    var bestIntent = null;
    for (var i = 0; i < KB.length; i++) {
      var s = scoreIntent(KB[i], tokens, padded);
      if (s > bestScore) {
        bestScore = s;
        bestIntent = KB[i];
      }
    }
    if (bestScore < 3 || !bestIntent) return null;
    var ctas = [];
    var cta = lang === 'ar' ? (bestIntent.ctaAr || bestIntent.cta) : bestIntent.cta;
    if (cta && cta.href) ctas.push({ label: cta.label, href: cta.href });
    if (bestIntent.direct) ctas = ctas.concat(contactLinks(text, lang));
    return {
      id: bestIntent.id,
      score: bestScore,
      lang: lang,
      reply: pick(bestIntent.reply, bestIntent.replyAr, lang),
      ctas: ctas
    };
  }

  function fallbackFor(lang, question) {
    return {
      id: 'fallback',
      lang: lang,
      reply: lang === 'ar'
        ? 'السؤال ده مش عندي إجابة مؤكدة عليه، ومش هخمّن. أسرع حاجة: ابعت السؤال لأحمد نفسه على واتساب أو تليجرام وهيرد عليك، أو حطه في فورم المشروع (أو إيميل ' + CONFIG.email + ').'
        : 'I do not want to guess at that one. Send it to Ahmed directly on WhatsApp or Telegram and he will answer it properly, or put it in the project form (or email ' + CONFIG.email + ').',
      ctas: contactLinks(question, lang)
    };
  }

  var FALLBACK = fallbackFor('en', '');

  function answerFor(text) {
    return match(text) || fallbackFor(detectLang(text), text);
  }

  /* ---------------------------------------------------------
     Widget
     --------------------------------------------------------- */
  if (typeof document === 'undefined') {
    if (typeof module !== 'undefined' && module.exports) {
      module.exports = {
        match: match,
        answerFor: answerFor,
        fallbackFor: fallbackFor,
        detectLang: detectLang,
        normalize: normalize,
        prefill: prefill,
        KB: KB,
        FALLBACK: FALLBACK
      };
    }
    return;
  }

  var GREETING = {
    en: 'Hey, I am Ahmed\'s assistant. Ask me anything about the work: services, how pricing works, turnaround, or how to start a project.',
    ar: 'أهلاً، أنا مساعد أحمد. اسألني أي حاجة عن الشغل: الخدمات، الأسعار، المدة، أو إزاي تبدأ مشروع.'
  };

  var UI = {
    en: {
      placeholder: 'Type your question...',
      inputLabel: 'Your message',
      chips: [
        { label: 'Services', intent: 'services' },
        { label: 'Pricing', intent: 'pricing' },
        { label: 'Turnaround', intent: 'turnaround' },
        { label: 'See my work', href: CONFIG.portfolioUrl },
        { label: 'Start a project', href: CONFIG.orderUrl }
      ]
    },
    ar: {
      placeholder: 'اكتب سؤالك...',
      inputLabel: 'رسالتك',
      chips: [
        { label: 'الخدمات', intent: 'services' },
        { label: 'الأسعار', intent: 'pricing' },
        { label: 'المدة', intent: 'turnaround' },
        { label: 'شوف شغلي', href: CONFIG.portfolioUrl },
        { label: 'ابدأ مشروع', href: CONFIG.orderUrl }
      ]
    }
  };

  var els = {};
  var history = [];
  var busy = false;
  var uiLang = null;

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
      dir: 'auto',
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

  function addMessage(role, text, ctas, opts) {
    var lang = (opts && opts.lang) || detectLang(text);
    var list = [];
    if (ctas) list = Object.prototype.toString.call(ctas) === '[object Array]' ? ctas : [ctas];
    var wrap = el('div', 'at-chat-msg at-chat-msg-' + role);
    var bubble = el('div', 'at-chat-bubble', { dir: 'auto', lang: lang });
    bubble.textContent = text;
    wrap.appendChild(bubble);
    if (list.length) {
      var row = el('div', 'at-chat-ctas');
      for (var i = 0; i < list.length; i++) {
        var c = list[i];
        if (!c || !c.href) continue;
        var link = el('a', 'at-chat-cta' + (c.kind ? ' at-chat-cta-' + c.kind : ''), { href: c.href });
        if (c.external) {
          link.setAttribute('target', '_blank');
          link.setAttribute('rel', 'noopener');
        }
        link.textContent = c.label;
        row.appendChild(link);
      }
      if (row.childNodes.length) wrap.appendChild(row);
    }
    els.log.appendChild(wrap);
    scrollLog();
    if (!opts || !opts.skipSave) {
      history.push({ role: role, text: text, ctas: list, lang: lang });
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

  function renderChips(lang) {
    var ui = UI[lang] || UI.en;
    els.chips.innerHTML = '';
    ui.chips.forEach(function (chip) {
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

  function setUiLang(lang) {
    if (uiLang === lang) return;
    uiLang = lang;
    var ui = UI[lang] || UI.en;
    els.input.setAttribute('placeholder', ui.placeholder);
    els.input.setAttribute('aria-label', ui.inputLabel);
    renderChips(lang);
  }

  function answerForIntent(id, lang) {
    var entry = KB.filter(function (k) { return k.id === id; })[0];
    if (!entry) return fallbackFor(lang, '');
    var cta = lang === 'ar' ? (entry.ctaAr || entry.cta) : entry.cta;
    return {
      lang: lang,
      reply: pick(entry.reply, entry.replyAr, lang),
      ctas: cta && cta.href ? [cta] : []
    };
  }

  function ask(text, forcedIntent) {
    if (busy) return;
    var lang = detectLang(text);
    setUiLang(lang);
    addMessage('user', text, null, { lang: lang });
    hideChips();
    busy = true;
    var typing = showTyping();
    var answer = forcedIntent ? answerForIntent(forcedIntent, lang) : answerFor(text);
    var delay = Math.min(1900, 550 + answer.reply.length * 9);
    window.setTimeout(function () {
      if (typing.parentNode) typing.parentNode.removeChild(typing);
      addMessage('bot', answer.reply, answer.ctas, { lang: answer.lang || lang });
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
      addMessage('bot', GREETING[uiLang] || GREETING.en, null, { lang: uiLang || 'en' });
      return;
    }
    history.forEach(function (m) {
      addMessage(m.role, m.text, m.ctas || m.cta || null, { skipSave: true, lang: m.lang || detectLang(m.text) });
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
    // Start in the visitor's own language when the browser asks for Arabic.
    setUiLang(/^ar\b/i.test(navigator.language || '') ? 'ar' : 'en');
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
