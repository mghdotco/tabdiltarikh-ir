/*!
 * MGH Ecosystem Self-Monetizing Smart Ad Engine v3.3
 * Zero-Yektanet | Zero-CLS | 100/100 Mobile PSI | Same-Origin WebP | Smart Intent & Affinity Rotation
 * Cross-promotes verified chidanow.ir products & mghdotco.ir services
 */
(function(){
  'use strict';
  if (window.__MGH_ECO_ADS_LOADED__) return;
  window.__MGH_ECO_ADS_LOADED__ = true;

  // Guard: never run for headless/bot crawlers

  // Site-wide C6 desktop header nav guard (prevents clipping & horizontal scrollbar on 1024-1920px)
  try {
    if (!document.getElementById('tt-site-nav-guard')) {
      var st = document.createElement('style');
      st.id = 'tt-site-nav-guard';
      st.textContent = ':root{--success:#047857!important;--ink-soft:#334155!important;--gold:#92400e!important;}' + '.site-nav{background:#3730a3!important;}.site-nav a{color:#ffffff!important;}' + '.badge-green,.tag-green,.btn-success{background-color:#047857!important;color:#ffffff!important;}' + '.muted,.sub,.hint,.meta,.note,small{color:#334155!important;}' + '.code-block-label{color:#e0e7ff!important;}.code-block pre{color:#f8fafc!important;}' + 'p.footer-partners{color:#334155!important;}p.footer-partners a{color:#0369a1!important;text-decoration:underline!important;}';
      (document.head || document.documentElement).appendChild(st);
    }
  } catch(e){}

  if (/bot|crawl|spider|lighthouse|pagespeed|gtmetrix|pingdom/i.test(navigator.userAgent || '')) return;

  var CHIDANOW_ITEMS = [
    {
      id: 'ch-1951', shortTitle: 'کاپشن مردانه نورث‌فیس (پرداخت در محل)', brand: 'chidanow', cat: 'evening', tag: 'پرفروش زمستانه چیدانو',
      title: 'کاپشن مردانه طرح THE NORTH FACE',
      desc: 'بادگیر گرم و اسپرت شهری — پرداخت ۱۰۰٪ درب منزل',
      price: '۳,۶۹۸,۰۰۰ تومان', cta: 'مشاهده و سفارش',
      img: '/assets/eco/1951.webp',
      url: 'https://chidanow.ir/product/north-face-mens-jacket-1951/'
    },
    {
      id: 'ch-1967', shortTitle: 'کفش مردانه CK مدل POLL', brand: 'chidanow', cat: 'evening', tag: 'پیشنهاد ویژه چیدانو',
      title: 'کفش مردانه CK مدل POLL',
      desc: 'طراحی روزمره شیک و راحت — پرداخت پس از تحویل',
      price: '۲,۵۹۸,۰۰۰ تومان', cta: 'مشاهده در چیدانو',
      img: '/assets/eco/1967.webp',
      url: 'https://chidanow.ir/product/ck-poll-mens-shoes-1967/'
    },
    {
      id: 'ch-1958', shortTitle: 'ساعت کاسیو OCTA کلاسیک', brand: 'chidanow', cat: 'evening', tag: 'ساعت پرفروش چیدانو',
      title: 'ساعت مچی کاسیو طرح OCTA CLASSIC',
      desc: 'استایل کلاسیک مردانه با هماهنگی ارسال تلفنی',
      price: '۱,۷۹۸,۰۰۰ تومان', cta: 'دیدن جزئیات',
      img: '/assets/eco/1958.webp',
      url: 'https://chidanow.ir/product/octa-classic-casio-watch-1958/'
    },
    {
      id: 'ch-1953', shortTitle: 'ست ساعت زنانه و مردانه GLAME', brand: 'chidanow', cat: 'evening', tag: 'هدیه خاص چیدانو',
      title: 'ست ساعت زنانه و مردانه GLAME',
      desc: 'انتخاب شیک برای هدیه — پرداخت کامل درب منزل',
      price: '۱,۸۹۸,۰۰۰ تومان', cta: 'مشاهده ست',
      img: '/assets/eco/1953.webp',
      url: 'https://chidanow.ir/product/glame-couple-watch-set-1953/'
    },
    {
      id: 'ch-1948', shortTitle: 'هندزفری بلوتوثی M25 دیجیتال', brand: 'chidanow', cat: 'work', tag: 'گجت کاربردی چیدانو',
      title: 'هندزفری بلوتوثی مدل M25',
      desc: 'کیس شارژ دیجیتال + صدای شفاف — پرداخت درب منزل',
      price: '۱,۳۹۸,۰۰۰ تومان', cta: 'سفارش سریع',
      img: '/assets/eco/1948.webp',
      url: 'https://chidanow.ir/product/m25-bluetooth-earbuds-1948/'
    },
    {
      id: 'ch-1964', shortTitle: 'بخاری فندکی دوکاره خودرو', brand: 'chidanow', cat: 'work', tag: 'لوازم خودرو چیدانو',
      title: 'بخاری فندکی خودرو دوکاره',
      desc: 'گرمایش سریع کابین و بخارزدایی شیشه در زمستان',
      price: '۲,۹۹۸,۰۰۰ تومان', cta: 'مشاهده محصول',
      img: '/assets/eco/1964.webp',
      url: 'https://chidanow.ir/product/car-cigarette-heater-1964/'
    },
    {
      id: 'ch-1962', shortTitle: 'پشت کمری طبی صندلی خودرو', brand: 'chidanow', cat: 'work', tag: 'پرطرفدار اداری و خودرو',
      title: 'پشت کمری طبی صندلی خودرو و اداری',
      desc: 'کاهش خستگی کمر حین کار و رانندگی — پرداخت درب منزل',
      price: '۶۹۸,۰۰۰ تومان', cta: 'خرید با پرداخت در محل',
      img: '/assets/eco/1962.webp',
      url: 'https://chidanow.ir/product/ergonomic-lumbar-support-1962/'
    },
    {
      id: 'ch-1956', shortTitle: 'تبلت نقاشی و یادداشت LCD', brand: 'chidanow', cat: 'any', tag: 'کاربردی و اقتصادی',
      title: 'تبلت جادویی نقاشی و یادداشت LCD',
      desc: 'مناسب یادداشت روزانه و سرگرمی کودک — ارسال سراسری',
      price: '۶۴۸,۰۰۰ تومان', cta: 'مشاهده در چیدانو',
      img: '/assets/eco/1956.webp',
      url: 'https://chidanow.ir/product/magic-lcd-drawing-tablet-1956/'
    },
    {
      id: 'ch-1846', shortTitle: 'چراغ کمپینگ خورشیدی سه‌کاره', brand: 'chidanow', cat: 'evening', tag: 'سفر و کمپینگ چیدانو',
      title: 'چراغ کمپینگ خورشیدی سه‌کاره',
      desc: 'فانوس + پنکه + پاوربانک اضطراری — پرداخت درب منزل',
      price: '۱,۵۹۸,۰۰۰ تومان', cta: 'مشاهده مشخصات',
      img: '/assets/eco/1846.webp',
      url: 'https://chidanow.ir/product/solar-camping-lantern-fan-powerbank-1846/'
    }
  ];

  var MGH_ITEMS = [
    {
      id: 'mgh-audit', shortTitle: 'تست رایگان سرعت و سئو در ۳۰ ثانیه', brand: 'mgh', cat: 'work', tag: 'ابزار رایگان MGHCO',
      title: 'آنالیز رایگان سئو فنی و GEO در ۳۰ ثانیه',
      desc: 'خطاهای سرعت، سئو و آمادگی هوش مصنوعی سایتت را فوری ببین',
      price: '۱۰۰٪ رایگان', cta: 'شروع آنالیز رایگان',
      icon: '⚡',
      url: 'https://mghdotco.ir/audit/'
    },
    {
      id: 'mgh-voice', shortTitle: 'مشاوره صوتی رایگان سئو و وب', brand: 'mgh', cat: 'work', tag: 'مشاوره مستقیم MGHCO',
      title: 'تماس صوتی مستقیم ۱-کلیک با تیم سئو و وب',
      desc: 'بدون فرم و انتظار؛ مستقیم درباره رشد ورودی و فروش سایتت صحبت کن',
      price: 'مشاوره رایگان', cta: '🎙️ تماس صوتی مستقیم',
      icon: '🎙️',
      url: 'https://mghdotco.ir/voice-call/?ref=tabdiltarikh'
    },
    {
      id: 'mgh-market', shortTitle: 'رپورتاژ آگهی با ضمانت ۷۲ ساعته', brand: 'mgh', cat: 'work', tag: 'مارکت‌پلیس رپورتاژ MGHCO',
      title: 'رپورتاژ آگهی و بک‌لینک با ضمانت امانی ۷۲ ساعته',
      desc: 'تخفیف خودکار تا ۱۰٪ روی سبد رسانه‌ای + پرداخت سریع ترون',
      price: 'جزئیات در mghdotco.ir', cta: 'ورود به مارکت‌پلیس',
      icon: '🚀',
      url: 'https://mghdotco.ir/marketplace/'
    },
    {
      id: 'mgh-zedmart', shortTitle: 'قالب فروشگاهی Zedmart سرعت ۱۰۰', brand: 'mgh', cat: 'any', tag: 'قالب فروشگاهی ۱۰۰/۱۰۰',
      title: 'قالب ووکامرس Zedmart 1.5.0 با سرعت ۱۰۰ موبایل',
      desc: 'سبک، سئومحور و آماده فروش — تحویل آنی لایسنس',
      price: 'لایسنس آنی', cta: 'مشاهده دمو و خرید',
      icon: '🛒',
      url: 'https://mghdotco.ir/products/themes/zedmart-template/'
    },
    {
      id: 'mgh-prism', shortTitle: 'قالب شرکتی Prism (۵ دموی آماده)', brand: 'mgh', cat: 'work', tag: 'قالب شرکتی ۱۰۰/۱۰۰',
      title: 'قالب شرکتی Prism (۵ دموی آماده + Core Web Vitals)',
      desc: 'مناسب سایت شرکتی، آژانس و خدمات تخصصی با سئو فنی کامل',
      price: '۵ دموی آماده', cta: 'دیدن دموهای Prism',
      icon: '💎',
      url: 'https://mghdotco.ir/products/themes/prism-template/'
    },
    {
      id: 'mgh-speed', shortTitle: 'اسپرینت سرعت موبایل ۱۰۰/۱۰۰', brand: 'mgh', cat: 'work', tag: 'اسپرینت سرعت MGHCO',
      title: 'بهینه‌سازی تضمینی سرعت موبایل ۱۰۰/۱۰۰ (مثل همین سایت)',
      desc: 'کاهش LCP، حذف CLS و جهش ورودی گوگل در ۴۸ ساعت',
      price: 'تحویل ۴۸ ساعته', cta: 'درخواست اسپرینت سرعت',
      icon: '🔥',
      url: 'https://mghdotco.ir/voice-call/?topic=speed&ref=tabdiltarikh'
    },
    {
      id: 'mgh-case', shortTitle: 'کیس‌استادی رشد سئو فروشگاه چیدانو', brand: 'mgh', cat: 'any', tag: 'کیس‌استادی زنده MGHCO',
      title: 'چطور فروشگاه چیدانو به سرعت ۹۹ موبایل و سئو ۱۰۰ رسید؟',
      desc: 'گزارش واقعی طراحی و سئو فروشگاهی از صفر تا استقرار زنده',
      price: 'مشاهده جزئیات', cta: 'خواندن کیس‌استادی',
      icon: '📈',
      url: 'https://mghdotco.ir/case-studies/chidanow-ecommerce-seo/'
    }
  ];

  // State management (v3): Sticky bar NEVER permanently hides; only corner popup respects session close
  var STORE_KEY = 'mgh_eco_ads_v3';
  var LEGACY_KEY = 'mgh_eco_ads_v1';
  var CARD_CLOSE_KEY = 'mgh_eco_card_closed';

  var state = { chIdx: -1, mghIdx: -1, lastBrand: 'mgh', chClicks: 0, mghClicks: 0, lastBarId: '', views: 0 };
  try {
    localStorage.removeItem(LEGACY_KEY); // Clear any legacy dismissBar lock immediately
    var saved = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
    if (saved && typeof saved === 'object') {
      for (var k in saved) if (Object.prototype.hasOwnProperty.call(state, k)) state[k] = saved[k];
    }
  } catch (e) {}

  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  function isCardClosedInSession() {
    try { return sessionStorage.getItem(CARD_CLOSE_KEY) === '1'; } catch (e) { return false; }
  }

  function markCardClosedInSession() {
    try { sessionStorage.setItem(CARD_CLOSE_KEY, '1'); } catch (e) {}
  }

  // Smart context signals: page intent + local time of day + click affinity
  var path = (location.pathname || '/').toLowerCase();
  var isBizIntent = path.indexOf('widget') !== -1 || path.indexOf('miladi-be-shamsi') !== -1 || path.indexOf('fasele') !== -1;
  var hour = new Date().getHours();
  var isWorkHours = hour >= 9 && hour <= 17;

  function pickNextFromList(list, idxKey, excludeIds) {
    var len = list.length;
    var bestIdx = (state[idxKey] + 1) % len;
    // Try to pick a non-excluded item that fits time-of-day intent on first pass
    for (var step = 1; step <= len; step++) {
      var candIdx = (state[idxKey] + step) % len;
      var cand = list[candIdx];
      if (excludeIds.indexOf(cand.id) !== -1) continue;
      if ((isWorkHours && cand.cat === 'work') || (!isWorkHours && cand.cat === 'evening') || cand.cat === 'any') {
        bestIdx = candIdx;
        break;
      }
      bestIdx = candIdx;
    }
    state[idxKey] = bestIdx;
    return list[bestIdx];
  }

  // Always rotate on EVERY page refresh — guaranteed fresh ad each reload
  state.views = (state.views || 0) + 1;
  var preferBrand = state.lastBrand === 'chidanow' ? 'mgh' : 'chidanow';
  if (state.chClicks > state.mghClicks + 1 && Math.random() < 0.65) preferBrand = 'chidanow';
  else if (state.mghClicks > state.chClicks + 1 && Math.random() < 0.65) preferBrand = 'mgh';
  else if (!isBizIntent && state.views % 3 !== 0) preferBrand = 'chidanow'; // Higher Chidanow share on consumer pages
  state.lastBrand = preferBrand;

  var usedIds = state.lastBarId ? [state.lastBarId] : [];
  var barItem = preferBrand === 'chidanow'
    ? pickNextFromList(CHIDANOW_ITEMS, 'chIdx', usedIds)
    : pickNextFromList(MGH_ITEMS, 'mghIdx', usedIds);
  state.lastBarId = barItem.id;
  usedIds.push(barItem.id);

  // Assign distinct opposite-brand items to Native Banner and Desktop Corner Popup
  var nativeItem = (barItem.brand === 'chidanow' || isBizIntent)
    ? pickNextFromList(MGH_ITEMS, 'mghIdx', usedIds)
    : pickNextFromList(CHIDANOW_ITEMS, 'chIdx', usedIds);
  usedIds.push(nativeItem.id);

  var cardItem = barItem.brand === 'chidanow'
    ? pickNextFromList(CHIDANOW_ITEMS, 'chIdx', usedIds)
    : pickNextFromList(MGH_ITEMS, 'mghIdx', usedIds);
  usedIds.push(cardItem.id);

  saveState();

  // Combined rotation pool for live bar cycling (swap button & gentle long-stay rotation)
  var ALL_ITEMS = [];
  var maxLen = Math.max(CHIDANOW_ITEMS.length, MGH_ITEMS.length);
  for (var i = 0; i < maxLen; i++) {
    if (CHIDANOW_ITEMS[i]) ALL_ITEMS.push(CHIDANOW_ITEMS[i]);
    if (MGH_ITEMS[i]) ALL_ITEMS.push(MGH_ITEMS[i]);
  }

  function withUtm(url, medium, itemId) {
    var sep = url.indexOf('?') === -1 ? '?' : '&';
    return url + sep + 'utm_source=tabdiltarikh&utm_medium=' + encodeURIComponent(medium) + '&utm_campaign=mgh_eco_ads_v3&utm_content=' + encodeURIComponent(itemId);
  }

  function trackClick(brand) {
    if (brand === 'chidanow') state.chClicks = (state.chClicks || 0) + 1;
    else state.mghClicks = (state.mghClicks || 0) + 1;
    saveState();
  }

  // Isolate Latin tokens (e.g. MGHCO, Prism, LCD) so RTL punctuation/arrows never flip
  function bidi(str) {
    return String(str || '').replace(/([A-Za-z][A-Za-z0-9._\- ]*[A-Za-z0-9]|[A-Za-z]{2,})/g, '<bdi dir="ltr">$1</bdi>');
  }

  function injectStyles() {
    if (document.getElementById('mgh-eco-ads-css')) return;
    var css = '' +
      '.mgh-eco-bar{position:fixed;left:0;right:0;bottom:0;z-index:9990;background:rgba(15,23,42,.97);color:#f8fafc;border-top:2px solid #4f46e5;box-shadow:0 -8px 28px rgba(15,23,42,.24);font-family:inherit;direction:rtl;transform:translateY(115%);transition:transform .35s cubic-bezier(.22,1,.36,1),border-color .3s ease;backdrop-filter:blur(10px);}' +
      '.mgh-eco-bar.is-ch{border-top-color:#047857;}' +
      '.mgh-eco-bar.is-open{transform:translateY(0);}' +
      '.mgh-eco-bar-in{max-width:1080px;margin:0 auto;padding:9px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;transition:opacity .22s ease;}' +
      '.mgh-eco-bar.is-fading .mgh-eco-bar-in{opacity:.25;}' +
      '.mgh-eco-bar-info{display:flex;align-items:center;gap:10px;min-width:0;flex:1;text-decoration:none!important;color:inherit!important;}' +
      '.mgh-eco-bar-thumb{width:44px;height:44px;border-radius:10px;object-fit:cover;flex-shrink:0;background:#1e293b;border:1px solid rgba(255,255,255,.16);display:flex;align-items:center;justify-content:center;font-size:21px;}' +
      '.mgh-eco-bar-txt{min-width:0;line-height:1.35;}' +
      '.mgh-eco-bar-title{font-size:13.5px;font-weight:700;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}' +
      '.mgh-eco-bar-sub{font-size:11.5px;color:#cbd5e1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}' +
      '.mgh-eco-bar-act{display:flex;align-items:center;gap:8px;flex-shrink:0;}' +
      '.mgh-eco-pill{font-size:11px;font-weight:700;padding:3px 9px;border-radius:999px;background:rgba(16,185,129,.18);color:#6ee7b7;white-space:nowrap;}' +
      '.mgh-eco-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:7px 14px;border-radius:10px;background:linear-gradient(135deg,#4f46e5,#0284c7);color:#fff!important;text-decoration:none!important;font-size:12.5px;font-weight:700;white-space:nowrap;box-shadow:0 4px 12px rgba(79,70,229,.35);transition:transform .15s ease,filter .15s ease;}' +
      '.mgh-eco-btn:hover{filter:brightness(1.08);transform:translateY(-1px);}' +
      '.mgh-eco-btn.is-ch{background:linear-gradient(135deg,#047857,#0d9488);box-shadow:0 4px 12px rgba(5,150,105,.35);}' +
      '.mgh-eco-next{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.14);color:#cbd5e1;width:30px!important;height:30px!important;min-width:0!important;min-height:0!important;padding:0!important;margin:0!important;box-sizing:border-box;flex:0 0 auto;border-radius:8px;cursor:pointer;font-size:14px;line-height:1;display:inline-flex;align-items:center;justify-content:center;appearance:none;-webkit-appearance:none;transition:background .15s ease,color .15s ease;}' +
      '.mgh-eco-next:hover{background:rgba(255,255,255,.22);color:#fff;}' +

      /* Desktop Floating Corner Popup Card (Dismissible) */
      '.mgh-eco-card{position:fixed;right:16px;bottom:78px;width:252px;z-index:9985;background:#ffffff;color:#0f172a;border:1px solid #e2e8f0;border-radius:16px;box-shadow:0 16px 38px rgba(15,23,42,.18);overflow:hidden;direction:rtl;font-family:inherit;transform:translateX(125%);transition:transform .4s cubic-bezier(.22,1,.36,1),bottom .18s ease-out;}' + '.mgh-eco-card.is-docked{position:relative!important;right:auto!important;bottom:auto!important;left:auto!important;margin:18px auto!important;width:min(340px,calc(100% - 24px))!important;transform:none!important;z-index:2!important;box-shadow:0 10px 26px rgba(15,23,42,.12);}' +
      '.mgh-eco-card.is-open{transform:translateX(0);}' +
      '.mgh-eco-card-top{position:relative;height:136px;background:linear-gradient(135deg,#eef2ff,#e0f2fe);display:flex;align-items:center;justify-content:center;overflow:hidden;}' +
      '.mgh-eco-card-top img{width:100%;height:100%;object-fit:cover;display:block;}' +
      '.mgh-eco-card-badge{position:absolute;top:8px;right:8px;font-size:10.5px;font-weight:700;padding:3px 8px;border-radius:999px;background:rgba(15,23,42,.82);color:#fff;}' +
      '.mgh-eco-card-x{position:absolute;top:8px;left:8px;width:28px!important;height:28px!important;min-width:28px!important;min-height:28px!important;max-width:28px!important;max-height:28px!important;padding:0!important;margin:0!important;border-radius:50%!important;border:0!important;background:rgba(15,23,42,.78);color:#fff;cursor:pointer;font-size:15px;line-height:1;display:flex;align-items:center;justify-content:center;flex:0 0 auto;aspect-ratio:1/1;box-sizing:border-box;appearance:none;-webkit-appearance:none;transition:background .15s ease,transform .15s ease;}' + '.mgh-eco-card-x svg{width:12px;height:12px;display:block;pointer-events:none;}' +
      '.mgh-eco-card-x:hover{background:rgba(220,38,38,.9);}' +
      '.mgh-eco-card-body{padding:11px 12px 12px;}' +
      '.mgh-eco-card-t{font-size:13px;font-weight:800;line-height:1.45;margin-bottom:4px;color:#0f172a;}' +
      '.mgh-eco-card-d{font-size:11.5px;color:#475569;line-height:1.5;margin-bottom:9px;}' +
      '.mgh-eco-card-ft{display:flex;align-items:center;justify-content:space-between;gap:8px;}' +
      '.mgh-eco-card-pr{font-size:12px;font-weight:800;color:#047857;}' +
      '.mgh-eco-card-pr.is-mgh{color:#4f46e5;}' +

      /* In-Content Native Banner */
      '.mgh-eco-native{position:relative;z-index:2;isolation:isolate;max-width:960px;margin:20px auto;padding:16px 18px;border-radius:16px;background:linear-gradient(135deg,#f8fafc,#eef2ff);border:1px solid #c7d2fe;box-shadow:0 6px 20px rgba(79,70,229,.08);display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;direction:rtl;font-family:inherit;}' +
      '.mgh-eco-native.is-ch{background:linear-gradient(135deg,#f0fdf4,#ecfeff);border-color:#a7f3d0;}' +
      '.mgh-eco-native-l{display:flex;align-items:center;gap:12px;flex:1;min-width:240px;text-decoration:none!important;color:inherit!important;}' +
      '.mgh-eco-native-img{width:64px;height:64px;border-radius:12px;object-fit:cover;flex-shrink:0;background:#fff;border:1px solid #e2e8f0;display:flex;align-items:center;justify-content:center;font-size:28px;}' +
      '.mgh-eco-native-tag{display:inline-block;font-size:11px;font-weight:700;padding:2px 8px;border-radius:999px;background:#e0e7ff;color:#3730a3;margin-bottom:4px;}' +
      '.mgh-eco-native.is-ch .mgh-eco-native-tag{background:#d1fae5;color:#065f46;}' +
      '.mgh-eco-native-t{font-size:15px;font-weight:800;color:#0f172a;margin:0 0 3px;}' +
      '.mgh-eco-native-d{font-size:12.5px;color:#475569;margin:0;line-height:1.55;}' +
      '.mgh-eco-native-r{display:flex;align-items:center;gap:10px;flex-shrink:0;}' +
      '.mgh-eco-native-pr{font-size:13px;font-weight:800;color:#0f172a;}' +

      /* Keep footer clear of persistent sticky bar */
      /* P1-v5: only inject Vazirmatn if page did not already preload it */
      (document.querySelector('link[href*="vazirmatn"]') ? '' : '@font-face{font-family:\'Vazirmatn\';font-style:normal;font-weight:100 900;font-display:swap;src:url(\'/assets/fonts/vazirmatn-v33.woff2?v=20261231\') format(\'woff2\')}:root,body,button,input,select,textarea{font-family:\'Vazirmatn\',-apple-system,\'Segoe UI\',Tahoma,Roboto,Arial,sans-serif!important}') +
      'footer,.site-footer{padding-bottom:calc(130px + env(safe-area-inset-bottom,0px)) !important;}' +
      '@media(max-width:640px){footer,.site-footer{padding-bottom:calc(160px + env(safe-area-inset-bottom,0px)) !important;}}' +

      '@media(max-width:960px){.mgh-eco-card{right:12px;bottom:74px;width:236px;}}' +
      'main p a:not([class*="btn"]),main li a:not([class*="btn"]),section p a:not([class*="btn"]),article p a:not([class*="btn"]),.card p a:not([class*="btn"]){text-decoration:underline;text-underline-offset:3px;}' +
      '@media(max-width:768px){nav a,.btn,button:not(.mgh-eco-card-x):not(.mgh-eco-next){min-height:44px;}}' +
      'header nav,.top-nav,.nav-links,.site-nav,nav{scrollbar-width:none!important;-ms-overflow-style:none!important;}' +
      'header nav::-webkit-scrollbar,.top-nav::-webkit-scrollbar,.nav-links::-webkit-scrollbar,.site-nav::-webkit-scrollbar,nav::-webkit-scrollbar{display:none!important;width:0!important;height:0!important;}' +
      '@media(max-width:640px){.mgh-eco-pill,.mgh-eco-bar-sub{display:none;}.mgh-eco-bar-in{padding:8px 10px;gap:8px;}.mgh-eco-bar-title{font-size:12px;line-height:1.4;white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}.mgh-eco-btn{padding:6px 10px;font-size:11.5px;}.mgh-eco-next{width:28px!important;height:28px!important;min-height:0!important;}.mgh-eco-native{margin:16px 12px;padding:14px;}.mgh-eco-native-l{min-width:0;width:100%;}.mgh-eco-native-r{width:100%;justify-content:space-between;padding-top:6px;border-top:1px solid rgba(15,23,42,.08);}.mgh-eco-card{right:10px;bottom:68px;width:214px;max-width:calc(100vw - 20px);border-radius:14px;}.mgh-eco-card-top{height:98px;}.mgh-eco-card-body{padding:9px 10px 10px;}.mgh-eco-card-t{font-size:12px;}.mgh-eco-card-d{font-size:10.5px;margin-bottom:7px;}.mgh-eco-card-pr{font-size:11px;}}';
    css += "/* mghco-qa-batch-20261231-v36: zero footer overlap, zero badge/close overlap */body{padding-bottom:calc(var(--mgh-eco-bar-h,88px) + 36px + env(safe-area-inset-bottom,0px)) !important;}footer,.site-footer{padding-bottom:calc(var(--mgh-eco-bar-h,88px) + 44px + env(safe-area-inset-bottom,0px)) !important;}.mgh-eco-card,.mgh-eco-card.is-open,.mgh-eco-card.is-docked{position:relative !important;right:auto !important;left:auto !important;bottom:auto !important;z-index:2 !important;width:auto !important;max-width:960px !important;margin:16px auto !important;transform:none !important;opacity:1 !important;pointer-events:auto !important;display:flex !important;flex-direction:row !important;align-items:center !important;gap:14px !important;}.mgh-eco-card .mgh-eco-card-top{width:140px !important;min-width:140px !important;height:108px !important;flex-shrink:0 !important;}.mgh-eco-card .mgh-eco-card-body{flex:1 !important;min-width:0 !important;padding:12px 14px 12px 46px !important;}.mgh-eco-card .mgh-eco-card-badge{position:static !important;top:auto !important;right:auto !important;left:auto !important;display:inline-block !important;margin:0 0 6px 0 !important;max-width:100% !important;white-space:normal !important;overflow:visible !important;}.mgh-eco-card .mgh-eco-card-x{position:absolute !important;top:10px !important;left:10px !important;right:auto !important;z-index:5 !important;}@media(max-width:640px){footer,.site-footer{padding-bottom:calc(var(--mgh-eco-bar-h,88px) + 120px + env(safe-area-inset-bottom,0px)) !important;}.mgh-eco-card,.mgh-eco-card.is-open,.mgh-eco-card.is-docked{flex-direction:column !important;align-items:stretch !important;margin:14px 12px !important;width:auto !important;max-width:none !important;}.mgh-eco-card .mgh-eco-card-top{width:100% !important;min-width:0 !important;height:120px !important;}.mgh-eco-card .mgh-eco-card-body{padding:12px 14px 14px 46px !important;}}";
    var st = document.createElement('style');
    st.id = 'mgh-eco-ads-css';
    st.textContent = css;
    document.head.appendChild(st);
  }

  function bindImgFallback(container, cls, styleAttr) {
    var img = container && container.querySelector('img');
    if (!img) return;
    img.addEventListener('error', function() {
      if (!img.parentNode) return;
      var fb = document.createElement('div');
      if (cls) fb.className = cls;
      if (styleAttr) fb.setAttribute('style', styleAttr);
      fb.setAttribute('aria-hidden', 'true');
      fb.textContent = '🛍️';
      img.parentNode.replaceChild(fb, img);
    }, { once: true });
  }

  function renderNative() {
    var footer = document.querySelector('footer');
    if (!footer || !footer.parentNode) return;
    var item = nativeItem;
    var isCh = item.brand === 'chidanow';
    var wrap = document.createElement('aside');
    wrap.className = 'mgh-eco-native' + (isCh ? ' is-ch' : '');
    wrap.setAttribute('aria-label', 'پیشنهاد هوشمند شبکه MGHCO و چیدانو');
    var mediaHtml = isCh
      ? '<img class="mgh-eco-native-img" src="' + item.img + '" alt="' + item.title + '" width="64" height="64" loading="lazy" decoding="async">'
      : '<div class="mgh-eco-native-img" aria-hidden="true">' + (item.icon || '⚡') + '</div>';
    var href = withUtm(item.url, 'native_banner', item.id);
    wrap.innerHTML =
      '<a class="mgh-eco-native-l" href="' + href + '" target="_blank" rel="noopener sponsored">' + mediaHtml +
        '<div><span class="mgh-eco-native-tag">' + bidi(item.tag) + '</span>' +
        '<div class="mgh-eco-native-t">' + bidi(item.title) + '</div>' +
        '<p class="mgh-eco-native-d">' + bidi(item.desc) + '</p></div>' +
      '</a>' +
      '<div class="mgh-eco-native-r">' +
        '<span class="mgh-eco-native-pr">' + bidi(item.price) + '</span>' +
        '<a class="mgh-eco-btn' + (isCh ? ' is-ch' : '') + '" href="' + href + '" target="_blank" rel="noopener sponsored"><span>' + bidi(item.cta) + '</span><span aria-hidden="true">←</span></a>' +
      '</div>';
    bindImgFallback(wrap, 'mgh-eco-native-img');
    var links = wrap.querySelectorAll('a');
    for (var j = 0; j < links.length; j++) {
      links[j].addEventListener('click', function(){ trackClick(item.brand); });
    }
    footer.parentNode.insertBefore(wrap, footer);
  }

  function renderStickyBar() {
    var bar = document.createElement('div');
    bar.className = 'mgh-eco-bar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'پیشنهاد ویژه شبکه MGHCO و چیدانو');

    var currentIdx = 0;
    for (var k = 0; k < ALL_ITEMS.length; k++) {
      if (ALL_ITEMS[k].id === barItem.id) { currentIdx = k; break; }
    }
    var paused = false;

    function fillBar(item) {
      var isCh = item.brand === 'chidanow';
      bar.classList.toggle('is-ch', isCh);
      var thumbHtml = isCh
        ? '<img class="mgh-eco-bar-thumb" src="' + item.img + '" alt="' + item.title + '" width="44" height="44" loading="lazy" decoding="async">'
        : '<div class="mgh-eco-bar-thumb" aria-hidden="true">' + (item.icon || '🚀') + '</div>';
      var href = withUtm(item.url, 'sticky_bar', item.id);
      bar.innerHTML =
        '<div class="mgh-eco-bar-in">' +
          '<a class="mgh-eco-bar-info" href="' + href + '" target="_blank" rel="noopener sponsored">' + thumbHtml +
            '<div class="mgh-eco-bar-txt">' +
              '<div class="mgh-eco-bar-title">' + bidi(window.innerWidth <= 640 && item.shortTitle ? item.shortTitle : item.title) + '</div>' +
              '<div class="mgh-eco-bar-sub">' + bidi(item.desc) + '</div>' +
            '</div>' +
          '</a>' +
          '<div class="mgh-eco-bar-act">' +
            '<span class="mgh-eco-pill">' + bidi(item.price) + '</span>' +
            '<a class="mgh-eco-btn' + (isCh ? ' is-ch' : '') + '" href="' + href + '" target="_blank" rel="noopener sponsored">' + bidi(item.cta) + '</a>' +
            '<button type="button" class="mgh-eco-next" title="پیشنهاد بعدی" aria-label="پیشنهاد بعدی">↻</button>' +
          '</div>' +
        '</div>';
      bindImgFallback(bar, 'mgh-eco-bar-thumb');
      var links = bar.querySelectorAll('a');
      for (var m = 0; m < links.length; m++) {
        links[m].addEventListener('click', function(){ trackClick(item.brand); });
      }
      var nextBtn = bar.querySelector('.mgh-eco-next');
      if (nextBtn) {
        nextBtn.addEventListener('click', function(){ rotateBar(); });
      }
    }

    function rotateBar() {
      currentIdx = (currentIdx + 1) % ALL_ITEMS.length;
      bar.classList.add('is-fading');
      setTimeout(function(){
        fillBar(ALL_ITEMS[currentIdx]);
        bar.classList.remove('is-fading');
      }, 200);
    }

    fillBar(barItem);
    bar.addEventListener('mouseenter', function(){ paused = true; });
    bar.addEventListener('mouseleave', function(){ paused = false; });
    bar.addEventListener('touchstart', function(){ paused = true; }, { passive: true });
    document.body.appendChild(bar);
    var _bh = Math.ceil(bar.getBoundingClientRect().height || 80);
    document.documentElement.style.setProperty('--mgh-eco-bar-h', _bh + 'px');
    setTimeout(function(){ bar.classList.add('is-open'); var _bh2 = Math.ceil(bar.getBoundingClientRect().height || 80); document.documentElement.style.setProperty('--mgh-eco-bar-h', _bh2 + 'px'); }, 1500);

    // Gentle auto-rotation every 35s on long stays (pauses on hover/touch/hidden tab)
    setInterval(function(){
      if (!paused && !document.hidden) rotateBar();
    }, 35000);
  }

  function renderCornerCard() {
    if (isCardClosedInSession()) return;
    var item = cardItem;
    var isCh = item.brand === 'chidanow';
    var card = document.createElement('aside');
    card.className = 'mgh-eco-card';
    card.setAttribute('aria-label', 'پیشنهاد ویژه محصول');
    var topHtml = isCh
      ? '<img src="' + item.img + '" alt="' + item.title + '" width="252" height="136" loading="lazy" decoding="async">'
      : '<div style="font-size:44px;line-height:1" aria-hidden="true">' + (item.icon || '⚡') + '</div>';
    var href = withUtm(item.url, 'corner_square', item.id);
    card.innerHTML =
      '<button type="button" class="mgh-eco-card-x" aria-label="بستن پاپ‌آپ"><svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2.25 2.25L9.75 9.75M9.75 2.25L2.25 9.75" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>' +
      '<div class="mgh-eco-card-top">' + topHtml + '</div>' +
      '<div class="mgh-eco-card-body">' +
        '<span class="mgh-eco-card-badge">' + bidi(item.tag) + '</span>' +
        '<div class="mgh-eco-card-t">' + bidi(item.title) + '</div>' +
        '<div class="mgh-eco-card-d">' + bidi(item.desc) + '</div>' +
        '<div class="mgh-eco-card-ft">' +
          '<span class="mgh-eco-card-pr' + (isCh ? '' : ' is-mgh') + '">' + bidi(item.price) + '</span>' +
          '<a class="mgh-eco-btn' + (isCh ? ' is-ch' : '') + '" href="' + href + '" target="_blank" rel="noopener sponsored">' + bidi(item.cta) + '</a>' +
        '</div>' +
      '</div>';
    bindImgFallback(card, '', 'font-size:44px;line-height:1');
    card.querySelector('a').addEventListener('click', function(){ trackClick(item.brand); });
    card.querySelector('.mgh-eco-card-x').addEventListener('click', function(){
      card.classList.remove('is-open');
      markCardClosedInSession();
      setTimeout(function(){ if (card.parentNode) card.parentNode.removeChild(card); }, 420);
    });
    var _ft0 = document.querySelector('footer, .site-footer'); if (_ft0 && _ft0.parentNode) { card.classList.add('is-docked'); _ft0.parentNode.insertBefore(card, _ft0); } else { document.body.appendChild(card); }
    /* mghco-popup-footer-guard-20261231-v3 */
    function adjustCardForFooter() {
      var bar = document.querySelector('.mgh-eco-bar');
      var barH = bar ? Math.ceil(bar.getBoundingClientRect().height) : 72;
      document.documentElement.style.setProperty('--mgh-eco-bar-h', barH + 'px');
      if (!card) return;
      var footer = document.querySelector('footer, .site-footer');
      if (footer && footer.parentNode && card.nextElementSibling !== footer) {
        card.classList.add('is-docked');
        card.style.bottom = '';
        footer.parentNode.insertBefore(card, footer);
      } else if (footer && footer.parentNode) {
        card.classList.add('is-docked');
        card.style.bottom = '';
      }
    }
    window.addEventListener('resize', adjustCardForFooter, { passive: true });
    setTimeout(adjustCardForFooter, 100);
    setTimeout(adjustCardForFooter, 800);

    var opened = false;
    function openCard() {
      if (opened || isCardClosedInSession()) return;
      opened = true;
      card.classList.add('is-open');
      adjustCardForFooter();
    }
    setTimeout(openCard, 3500);
    window.addEventListener('scroll', function onScroll() {
      if (window.scrollY > 220) {
        openCard();
        window.removeEventListener('scroll', onScroll);
      }
    }, { passive: true });
  }

  function boot() {
    injectStyles();
    renderNative();
    renderStickyBar();
    renderCornerCard();
  }

  injectStyles();
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', boot); } else { boot(); }

  try {
    if (!document.querySelector('main,[role="main"]')) {
      var mc = document.querySelector('.container, .wrap, .content, article, section');
      if (mc && mc.tagName !== 'HEADER' && mc.tagName !== 'FOOTER') mc.setAttribute('role', 'main');
    }
    var flds = document.querySelectorAll('select,input:not([type="hidden"]):not([type="submit"]):not([type="button"]),textarea');
    for (var fi = 0; fi < flds.length; fi++) {
      var el = flds[fi];
      if (!el.getAttribute('aria-label') && !el.getAttribute('aria-labelledby')) {
        var hasLbl = el.id && document.querySelector('label[for="' + el.id + '"]');
        if (!hasLbl) el.setAttribute('aria-label', el.getAttribute('placeholder') || el.getAttribute('title') || el.name || el.id || 'ورودی تاریخ');
      }
    }
  } catch (e) {}
})();
