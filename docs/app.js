(() => {
  'use strict';

  /* ------------------------------------------------------------------------
   * 1. Dark Mode Toggle (Modern Web Guidance: meta[name="color-scheme"])
   * ---------------------------------------------------------------------- */
  const COLOR_SCHEME_KEY = 'moshare-color-scheme';
  const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
  const themeToggle = document.getElementById('theme-toggle');
  const darkMql = window.matchMedia('(prefers-color-scheme: dark)');

  function getSystemScheme() {
    return darkMql.matches ? 'dark' : 'light';
  }

  function getStoredScheme() {
    try {
      const v = localStorage.getItem(COLOR_SCHEME_KEY);
      return v === 'light' || v === 'dark' ? v : null;
    } catch (_) {
      return null;
    }
  }

  function applyColorScheme(explicitScheme) {
    if (!colorSchemeMeta) return;
    colorSchemeMeta.content = explicitScheme ?? 'light dark';
  }

  themeToggle?.addEventListener('click', () => {
    const rendered = getStoredScheme() ?? getSystemScheme();
    const target = rendered === 'dark' ? 'light' : 'dark';
    const system = getSystemScheme();
    if (target === system) {
      try { localStorage.removeItem(COLOR_SCHEME_KEY); } catch (_) {}
      applyColorScheme(null);
    } else {
      try { localStorage.setItem(COLOR_SCHEME_KEY, target); } catch (_) {}
      applyColorScheme(target);
    }
  });

  window.addEventListener('storage', (ev) => {
    if (ev.key === COLOR_SCHEME_KEY) {
      applyColorScheme(getStoredScheme());
    }
  });

  /* ------------------------------------------------------------------------
   * 2. Native Bilingual EN / Arabic RTL Dictionary
   * ---------------------------------------------------------------------- */
  const LANG_KEY = 'moshare-lang';
  const I18N = {
    en: {
      skip: 'Skip to content',
      navSpeed: 'Speed',
      navScreens: 'Screens',
      navStrengths: 'Why MoShare',
      navEditions: 'Editions',
      navDownload: 'Download',
      ctaGetApk: 'Get APK',
      heroTitle: 'Move gigabytes in seconds.<br />No Wi-Fi. No ads.',
      heroLead:
        'Send apps, photos, videos, and entire phones over direct 5 GHz Wi-Fi — or share with any PC or iPhone through the browser. 100% offline, private, and safe with your banking apps.',
      heroCtaPrimary: 'Download Free APK',
      heroCtaSecondary: 'Test Transfer Speed',
      proofSpeedLabel: 'Peak speed (2.01 GB in 30s)',
      proofDexLabel: 'Offline & Bank-Safe',
      proofAdsValue: '0 Ads',
      proofTestsLabel: 'Old & new phones',
      tabHomeDark: 'Dark Home',
      tabHomeLight: 'Light Home',
      tabHomeAr: 'Arabic RTL',
      tabClone: 'Phone Clone',
      tabWeb: 'Web Share',
      stageCaptionDefault: 'Home (Dark) — Clean, fast access to Send, Receive & Clone',
      speedHeading: 'See how fast your files move.',
      speedSub:
        'Slide to pick a file size and compare real transfer times — from direct phone-to-phone 5 GHz to USB cable and browser sharing.',
      payloadLabel: 'File size',
      blueprintTitle: 'Fast & private by design',
      blueprintSub: 'Your files move directly between your devices — never through the internet.',
      planeControlTag: 'Private',
      planeControlTitle: 'Protected Pairing',
      planeControlDesc:
        'Pair in seconds with a QR code or 6-digit PIN. Every connection is encrypted and requires your approval before anything is received.',
      planeDataTag: '5 GHz Direct',
      planeDataTitle: 'Full-Speed Direct Link',
      planeDataDesc:
        'Sends multiple files at once (or one by one if you prefer), checks every app automatically, and resumes right where it left off if interrupted.',
      hwProofTitle: 'Live Hardware Proof',
      hwProofText:
        '2.01 GB (16 items) in 30s • 67.8 MB/s avg • 95.0 MB/s peak • Direct 5 GHz Wi-Fi 6 • Zero Router.',
      hwProofCta: 'Tap to inspect screenshot ↗',
      galleryHeading: 'Simple screens. Everything where you expect it.',
      gallerySub:
        'Tap any screen to view it full-size — designed to be fast, clean, and free of pop-ups or clutter.',
      shotPickerTitle: 'Pick Apps, Photos & Videos Easily',
      shotPickerDesc:
        'See real app icons, file sizes, and estimated transfer time. Send files one by one or up to 8 at once for maximum speed.',
      shotConnectTitle: 'One-Tap Nearby Connect',
      shotConnectDesc:
        'Nearby phones appear once in a single clean list — MoShare automatically picks the fastest connection for you.',
      shotCloneTitle: 'Full Phone Clone',
      shotCloneDesc:
        'Moving to a new phone? Select your apps, photos, videos, and folders in one place and move them together.',
      shotWebTitle: 'Share with Any PC or iPhone',
      shotWebDesc:
        'Scan a QR code or open a local link in any browser to send and receive files — no app needed on your computer or iPhone.',
      shotApkTitle: 'APK & XAPK Backup and Installer',
      shotApkDesc:
        'Turn any installed app into a shareable APK or XAPK file, and install .apk, .xapk, .apks, or .apkm files with compatibility checks.',
      shotRtlTitle: 'Full Arabic & English Support',
      shotRtlDesc:
        'Switch between English and Arabic in one tap with a clean, natural layout made for both languages.',
      strengthsHeading: 'Built for everyday peace of mind.',
      strengthsSub:
        'Fast transfers shouldn’t cost you your privacy, block your banking apps, or leave broken files behind.',
      str1Title: '100% Safe with Banking Apps',
      str1Body:
        'Many transfer apps trigger security warnings in banking apps because they request intrusive permissions. MoShare’s Standard edition removes all sensitive permissions completely — so your banking apps keep working normally with zero conflicts.',
      str1Fact1Label: 'Ads & trackers',
      str1Fact1Val: 'None (0)',
      str1Fact2Label: 'Internet required',
      str1Fact2Val: '100% Offline',
      str1Fact3Label: 'Banking app conflicts',
      str1Fact3Val: 'Verified Safe',
      str1Fact4Label: 'Official signature',
      str2Title: 'Apps arrive complete & ready to install',
      str2Body:
        'Modern Android apps and games are split across multiple files. MoShare transfers every piece together, verifies it automatically so nothing arrives corrupted, resumes automatically if disconnected, and saves everything neatly in your Downloads folder.',
      str2Fact1Label: 'File verification',
      str2Fact1Val: 'Automatic Check',
      str2Fact2Label: 'Speed modes',
      str2Fact3Label: 'If disconnected',
      str2Fact3Val: 'Auto-Resume',
      str2Fact4Label: 'Saved location',
      str3Title: 'Works with Android, PC, Mac & iPhone',
      str3Body:
        'Send files to any computer or iPhone through its built-in web browser without installing a single app, or share directly with nearby Android and Windows devices via Quick Share. Runs smoothly on both older and newer phones.',
      str3Fact1Label: 'Android support',
      str3Fact2Label: 'PC & iPhone',
      str3Fact2Val: 'Any Browser',
      str3Fact3Label: 'Package formats',
      str3Fact4Label: 'Languages',
      str3Fact4Val: 'English & Arabic RTL',
      editionsHeading: 'Pick the version that fits you.',
      editionsSub:
        'Choose Standard for everyday sharing with full banking-app safety, or Shizuku Edition if you want silent batch installs and full app-data transfer.',
      colCapability: 'Feature',
      colStandard: 'Standard (Recommended)',
      colShizuku: 'Shizuku Edition',
      rowBankSafe: '100% Safe with banking apps',
      rowDirect: '5 GHz Direct (no router), USB-C & Wi-Fi transfer',
      rowWebQs: 'PC & iPhone Browser Share + Quick Share',
      rowApkSuite: 'Extract apps to APK/XAPK & install any package',
      rowBatchInstall: 'Silent batch app install & game/app data transfer',
      rowHomeLayout: 'Home screen layout & system settings transfer',
      valVerified: 'Verified Safe',
      valPrivileged: 'Advanced build',
      valIncluded: 'Included',
      valSaf: 'Standard',
      valShizukuAuto: 'With Shizuku',
      valGuide: 'Wallpapers + Guide',
      valFullSnapshot: 'Full Transfer',
      downloadHeading: 'Download MoShare for Android.',
      downloadSub:
        'Free, ad-free, and officially signed. The app also notifies you when new updates are ready.',
      metaFree: 'Free & Ad-Free',
      dlStdTitle: 'Standard Edition',
      dlRecommended: 'Recommended',
      dlStdDesc:
        'Best for everyone. 100% safe with banking apps, with full 5 GHz Direct speed, Phone Clone, PC & iPhone Web Share, and APK/XAPK tools.',
      dlStdBtn: 'Download Standard APK',
      dlShzTitle: 'Shizuku Edition',
      dlPower: 'Power Users',
      dlShzDesc:
        'For advanced users with Shizuku: adds silent batch app installation, game/app data transfer, and home layout backup.',
      dlShzBtn: 'Download Shizuku APK',
      footerTag: 'Created by Mohamed Reda.',
      footerReleases: 'All Releases',
      footerRepo: 'GitHub Repository',
      badgeLive: 'Tested Live',
      badgeNoRouter: 'No Router',
      copied: 'Copied SHA-256',
    },
    ar: {
      skip: 'تخطي إلى المحتوى',
      navSpeed: 'السرعة',
      navScreens: 'الشاشات',
      navStrengths: 'ليه MoShare؟',
      navEditions: 'النسخ',
      navDownload: 'التحميل',
      ctaGetApk: 'تحميل APK',
      heroTitle: 'انقل جيجابايت في ثوانٍ.<br />بدون نت. بدون إعلانات.',
      heroLead:
        'انقل التطبيقات والصور والفيديوهات أو استنسخ هاتفك بالكامل بسرعة 5 GHz المباشرة، وشارك الملفات مع أي كمبيوتر أو آيفون من المتصفح — بدون إنترنت، بدون إعلانات، وآمن تماماً مع تطبيقات البنوك.',
      heroCtaPrimary: 'تحميل التطبيق مجاناً',
      heroCtaSecondary: 'جرّب حاسبة السرعة',
      proofSpeedLabel: 'أقصى سرعة (2.01 GB في 30 ث)',
      proofDexLabel: 'بدون نت وآمن مع البنوك',
      proofAdsValue: '0 إعلانات',
      proofTestsLabel: 'للهواتف القديمة والجديدة',
      tabHomeDark: 'داكن',
      tabHomeLight: 'فاتح',
      tabHomeAr: 'عربي RTL',
      tabClone: 'الاستنساخ',
      tabWeb: 'مشاركة الويب',
      stageCaptionDefault: 'الرئيسية (داكن) — وصول سريع للإرسال والاستلام والاستنساخ',
      speedHeading: 'شاهد سرعة نقل ملفاتك فعلياً.',
      speedSub:
        'حرّك الشريط لاختيار حجم ملفاتك وقارن وقت النقل الحقيقي — من الاتصال المباشر 5 GHz وحتى كابل USB ومشاركة المتصفح.',
      payloadLabel: 'حجم الملفات',
      blueprintTitle: 'سرعة عالية وخصوصية كاملة',
      blueprintSub: 'ملفاتك تنتقل مباشرة بين أجهزتك — لا تمر أبداً عبر الإنترنت أو أي سيرفر.',
      planeControlTag: 'خصوصية',
      planeControlTitle: 'اقتران آمن ومحمي',
      planeControlDesc:
        'اقترن في ثوانٍ عبر رمز QR أو رقم PIN من 6 أرقام. كل اتصال مشفّر ويتطلب موافقتك قبل استلام أي ملف.',
      planeDataTag: 'مباشر 5 GHz',
      planeDataTitle: 'نقل مباشر بأقصى سرعة',
      planeDataDesc:
        'ينقل عدة ملفات معاً (أو ملفاً تلو الآخر حسب اختيارك)، ويتحقق من سلامة كل تطبيق تلقائياً، ويكمل من حيث توقف لو انقطع الاتصال.',
      hwProofTitle: 'إثبات القياس الفعلي',
      hwProofText:
        '2.01 GB (16 ملفاً) في 30 ثانية • متوسط 67.8 MB/s • ذروة 95.0 MB/s • Direct 5 GHz Wi-Fi 6 بدون راوتر.',
      hwProofCta: 'اضغط لتكبير لقطة الشاشة ↗',
      galleryHeading: 'شاشات بسيطة وواضحة من أول استخدام.',
      gallerySub:
        'اضغط على أي شاشة لتكبيرها — واجهة نظيفة وسريعة بدون إعلانات منبثقة أو تعقيد.',
      shotPickerTitle: 'اختر التطبيقات والصور بسهولة',
      shotPickerDesc:
        'شاهد أيقونات التطبيقات الحقيقية والحجم والوقت المتوقع. أرسل الملفات واحداً تلو الآخر أو حتى 8 معاً لأقصى سرعة.',
      shotConnectTitle: 'اتصال فوري بضغطة واحدة',
      shotConnectDesc:
        'تظهر الهواتف القريبة في قائمة واحدة مرتبة — ويختار MoShare أسرع طريقة اتصال تلقائياً نيابةً عنك.',
      shotCloneTitle: 'استنساخ الهاتف بالكامل',
      shotCloneDesc:
        'انتقلت لهاتف جديد؟ حدّد تطبيقاتك وصورك وفيديوهاتك ومجلداتك من مكان واحد وانقلها دفعة واحدة.',
      shotWebTitle: 'شارك مع أي كمبيوتر أو آيفون',
      shotWebDesc:
        'امسح رمز QR أو افتح الرابط في المتصفح لتبادل الملفات مع الكمبيوتر والآيفون بدون تثبيت أي تطبيق إضافي.',
      shotApkTitle: 'تحويل التطبيقات لـ APK وتثبيت XAPK',
      shotApkDesc:
        'حوّل أي تطبيق مثبت إلى ملف APK أو XAPK قابل للمشاركة، وثبّت حزم .apk و .xapk و .apks مع فحص التوافق قبل التثبيت.',
      shotRtlTitle: 'دعم كامل للعربية والإنجليزية',
      shotRtlDesc:
        'بدّل بين العربية والإنجليزية بضغطة واحدة بتصميم مريح ومضبوط تماماً للغتين.',
      strengthsHeading: 'مصمم لراحتك وأمان هاتفك كل يوم.',
      strengthsSub:
        'النقل السريع لا يجب أن يكون على حساب خصوصيتك، أو يوقف تطبيقات البنوك، أو يترك ملفات تالفة.',
      str1Title: 'آمن 100% مع تطبيقات البنوك',
      str1Body:
        'كثير من تطبيقات النقل تسبب تحذيرات في تطبيقات البنوك بسبب صلاحياتها الحساسة. نسخة Standard من MoShare خالية تماماً من أي صلاحيات مزعجة — لتعمل تطبيقات البنوك لديك بشكل طبيعي 100%.',
      str1Fact1Label: 'الإعلانات والتتبع',
      str1Fact1Val: 'لا يوجد (0)',
      str1Fact2Label: 'هل يحتاج إنترنت؟',
      str1Fact2Val: 'يعمل بدون نت 100%',
      str1Fact3Label: 'تطبيقات البنوك',
      str1Fact3Val: 'آمن ومفحوص',
      str1Fact4Label: 'التوقيع الرسمي',
      str2Title: 'التطبيقات تصل كاملة وجاهزة للتثبيت',
      str2Body:
        'التطبيقات والألعاب الحديثة تتكون من عدة أجزاء. MoShare ينقل كل الأجزاء معاً، ويتحقق منها تلقائياً حتى لا يصل أي تطبيق تالفاً، ويكمل النقل تلقائياً عند الانقطاع، ويحفظ ملفاتك بشكل مرتب في مجلد التنزيلات.',
      str2Fact1Label: 'فحص سلامة الملفات',
      str2Fact1Val: 'فحص تلقائي',
      str2Fact2Label: 'أوضاع السرعة',
      str2Fact3Label: 'عند انقطاع الاتصال',
      str2Fact3Val: 'استكمال تلقائي',
      str2Fact4Label: 'مكان حفظ الملفات',
      str3Title: 'يعمل مع الأندرويد والكمبيوتر والآيفون',
      str3Body:
        'أرسل الملفات لأي كمبيوتر أو آيفون من خلال المتصفح بدون تثبيت أي برامج، أو شارك مباشرة مع أجهزة أندرويد وويندوز عبر Quick Share. يعمل بسلاسة على الهواتف القديمة والجديدة.',
      str3Fact1Label: 'إصدارات الأندرويد',
      str3Fact2Label: 'الكمبيوتر والآيفون',
      str3Fact2Val: 'عبر أي متصفح',
      str3Fact3Label: 'صيغ التطبيقات',
      str3Fact4Label: 'اللغات',
      str3Fact4Val: 'عربي وإنجليزي',
      editionsHeading: 'اختر النسخة المناسبة لاستخدامك.',
      editionsSub:
        'اختر نسخة Standard للاستخدام اليومي والأمان التام مع البنوك، أو نسخة Shizuku إذا كنت تريد التثبيت الصامت ونقل بيانات الألعاب والتطبيقات.',
      colCapability: 'الميزة',
      colStandard: 'نسخة Standard (موصى بها)',
      colShizuku: 'نسخة Shizuku',
      rowBankSafe: 'آمن 100% مع تطبيقات البنوك',
      rowDirect: 'نقل مباشر 5 GHz (بدون راوتر) وكابل USB وواي فاي',
      rowWebQs: 'مشاركة مع الكمبيوتر والآيفون + دعم Quick Share',
      rowApkSuite: 'تحويل التطبيقات لـ APK/XAPK وتثبيت كل الصيغ',
      rowBatchInstall: 'تثبيت جماعي صامت ونقل بيانات الألعاب والتطبيقات',
      rowHomeLayout: 'نقل ترتيب الشاشة الرئيسية وإعدادات الهاتف',
      valVerified: 'آمن ومفحوص',
      valPrivileged: 'للمتقدمين',
      valIncluded: 'متاح',
      valSaf: 'قياسي',
      valShizukuAuto: 'عبر Shizuku',
      valGuide: 'الخلفيات + دليل',
      valFullSnapshot: 'نقل كامل',
      downloadHeading: 'حمّل MoShare للأندرويد.',
      downloadSub:
        'مجاني تماماً، بدون إعلانات، وموقّع رسمياً. كما ينبّهك التطبيق تلقائياً عند توفر تحديث جديد.',
      metaFree: 'مجاني وبدون إعلانات',
      dlStdTitle: 'نسخة Standard',
      dlRecommended: 'موصى بها',
      dlStdDesc:
        'الأفضل للجميع. آمنة 100% مع تطبيقات البنوك، وتضم النقل المباشر 5 GHz، استنساخ الهاتف، مشاركة الكمبيوتر والآيفون، وأدوات APK/XAPK.',
      dlStdBtn: 'تحميل نسخة Standard',
      dlShzTitle: 'نسخة Shizuku',
      dlPower: 'للمتقدمين',
      dlShzDesc:
        'للمستخدمين المتقدمين مع Shizuku: تضيف التثبيت الصامت الجماعي، ونقل بيانات الألعاب والتطبيقات، ونسخ ترتيب الشاشة الرئيسية.',
      dlShzBtn: 'تحميل نسخة Shizuku',
      footerTag: 'تطوير محمد رضا.',
      footerReleases: 'كل الإصدارات',
      footerRepo: 'صفحة المشروع على GitHub',
      badgeLive: 'قياس فعلي',
      badgeNoRouter: 'بدون راوتر',
      copied: 'تم نسخ SHA-256',
    },
  };

  let currentLang = document.documentElement.lang === 'ar' ? 'ar' : 'en';

  function applyLanguage(lang) {
    currentLang = lang === 'ar' ? 'ar' : 'en';
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    try { localStorage.setItem(LANG_KEY, currentLang); } catch (_) {}

    const dict = I18N[currentLang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!key || !(key in dict)) return;
      if (key === 'heroTitle') {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    });

    // Update active stage caption
    const activeChip = document.querySelector('.switch-chip.is-active');
    const stageCaption = document.getElementById('hero-stage-caption');
    if (activeChip && stageCaption) {
      stageCaption.textContent =
        currentLang === 'ar'
          ? activeChip.getAttribute('data-caption-ar')
          : activeChip.getAttribute('data-caption-en');
    }

    renderTransportBars();
  }

  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
  });

  /* ------------------------------------------------------------------------
   * 3. Interactive Hero Phone Screen Switcher
   * ---------------------------------------------------------------------- */
  const heroImg = document.getElementById('hero-active-img');
  const heroBtn = document.getElementById('hero-active-btn');
  const stageCaption = document.getElementById('hero-stage-caption');
  const switchChips = Array.from(document.querySelectorAll('.switch-chip'));

  switchChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const src = chip.getAttribute('data-screen');
      if (!src || !heroImg) return;
      switchChips.forEach((c) => {
        const active = c === chip;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-selected', String(active));
      });
      const captionEn = chip.getAttribute('data-caption-en') || '';
      const captionAr = chip.getAttribute('data-caption-ar') || captionEn;
      const caption = currentLang === 'ar' ? captionAr : captionEn;

      heroImg.classList.add('is-swapping');
      window.setTimeout(() => {
        heroImg.src = src;
        heroImg.alt = caption || 'MoShare app screenshot';
        if (heroBtn) {
          heroBtn.setAttribute('data-lightbox-src', src);
          heroBtn.setAttribute('data-lightbox-caption', captionEn);
          heroBtn.setAttribute('data-lightbox-caption-ar', captionAr);
        }
        if (stageCaption && caption) stageCaption.textContent = caption;
        heroImg.classList.remove('is-swapping');
      }, 130);
    });
  });

  /* ------------------------------------------------------------------------
   * 4. Interactive Transport Benchmark Workbench
   * ---------------------------------------------------------------------- */
  const TRANSPORTS = [
    {
      nameEn: '5 GHz Direct (Wi-Fi 6 • No Router)',
      nameAr: 'اتصال مباشر 5 GHz (Wi-Fi 6 بدون راوتر)',
      mbps: 67.8,
      range: '95.0 peak / 67.8 avg MB/s',
      noRouter: true,
      measured: true,
    },
    {
      nameEn: 'USB-C Cable Direct',
      nameAr: 'كابل USB-C مباشر',
      mbps: 65,
      range: '40–90+ MB/s',
      noRouter: true,
      measured: false,
    },
    {
      nameEn: '5 GHz Personal Hotspot',
      nameAr: 'نقطة اتصال شخصية 5 GHz',
      mbps: 55,
      range: '35–80+ MB/s',
      noRouter: true,
      measured: false,
    },
    {
      nameEn: 'Wi-Fi Aware (Keep Internet On)',
      nameAr: 'Wi-Fi Aware (مع بقاء الإنترنت شغال)',
      mbps: 40,
      range: '25–60 MB/s',
      noRouter: true,
      measured: false,
    },
    {
      nameEn: 'Same Wi-Fi Router (5 GHz)',
      nameAr: 'نفس شبكة الواي فاي (5 GHz)',
      mbps: 38,
      range: '25–55 MB/s',
      noRouter: false,
      measured: false,
    },
    {
      nameEn: 'PC & iPhone Browser Share',
      nameAr: 'مشاركة الكمبيوتر والآيفون عبر المتصفح',
      mbps: 32,
      range: '20–50 MB/s',
      noRouter: false,
      measured: false,
    },
    {
      nameEn: 'Standard Hotspot (2.4 GHz)',
      nameAr: 'نقطة اتصال عادية (2.4 GHz)',
      mbps: 3.3,
      range: '11.3 peak / 3.3 avg MB/s',
      noRouter: true,
      measured: true,
    },
  ];

  const payloadSlider = document.getElementById('payload-slider');
  const payloadOutput = document.getElementById('payload-output');
  const barsHost = document.getElementById('transport-bars');

  function formatPayload(mb) {
    return mb >= 1000 ? `${(mb / 1000).toFixed(1)} GB` : `${mb} MB`;
  }

  function formatDuration(seconds) {
    if (seconds < 1) return '< 1s';
    const s = Math.round(seconds);
    if (s < 60) return `${s}s`;
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return rem > 0 ? `${m}m ${rem}s` : `${m}m`;
  }

  function renderTransportBars() {
    if (!barsHost || !payloadSlider) return;
    const sizeMb = Number(payloadSlider.value) || 2000;
    if (payloadOutput) payloadOutput.textContent = formatPayload(sizeMb);
    const dict = I18N[currentLang];
    const maxMbps = 68;

    barsHost.innerHTML = '';
    TRANSPORTS.forEach((t) => {
      const etaSec = sizeMb / t.mbps;
      const pct = Math.max(8, Math.min(100, Math.round((t.mbps / maxMbps) * 100)));
      const row = document.createElement('div');
      row.className = `t-row${t.measured ? ' is-measured' : ''}`;
      row.setAttribute('role', 'listitem');

      const badges = [];
      if (t.measured) badges.push(`<span class="t-badge">${dict.badgeLive}</span>`);
      if (t.noRouter) badges.push(`<span class="t-badge t-badge-norouter">${dict.badgeNoRouter}</span>`);

      row.innerHTML = `
        <div class="t-row-top">
          <div class="t-name-group">
            <span class="t-name">${currentLang === 'ar' ? t.nameAr : t.nameEn}</span>
            ${badges.join('')}
          </div>
          <div class="t-metrics mono">
            <span class="t-speed">${t.range}</span>
            <span class="t-eta">≈ ${formatDuration(etaSec)}</span>
          </div>
        </div>
        <div class="t-track" aria-hidden="true">
          <div class="t-fill" style="width:${pct}%"></div>
        </div>
      `;
      barsHost.appendChild(row);
    });
  }

  payloadSlider?.addEventListener('input', renderTransportBars);

  /* ------------------------------------------------------------------------
   * 5. Native Accessible <dialog closedby="any"> Lightbox + Safari Fallback
   * ---------------------------------------------------------------------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');

  function openLightbox(src, caption) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption || 'MoShare screenshot preview';
    if (lightboxCaption) lightboxCaption.textContent = caption || '';
    lightbox.showModal();
  }

  document.querySelectorAll('[data-lightbox-src]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cap =
        currentLang === 'ar'
          ? btn.getAttribute('data-lightbox-caption-ar') || btn.getAttribute('data-lightbox-caption')
          : btn.getAttribute('data-lightbox-caption');
      openLightbox(btn.getAttribute('data-lightbox-src'), cap);
    });
  });

  // Mandatory Safari fallback for <dialog closedby="any">
  if (lightbox && !('closedBy' in HTMLDialogElement.prototype)) {
    lightbox.addEventListener('click', (event) => {
      if (event.target !== lightbox) return;
      const rect = lightbox.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) lightbox.close();
    });
  }

  /* ------------------------------------------------------------------------
   * 6. SHA-256 Copy Buttons + Live GitHub Releases Hydration
   * ---------------------------------------------------------------------- */
  document.querySelectorAll('.sha-copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const sha = btn.getAttribute('data-sha');
      if (!sha) return;
      const orig = btn.textContent;
      try {
        await navigator.clipboard.writeText(sha);
        btn.textContent = I18N[currentLang].copied;
        window.setTimeout(() => { btn.textContent = orig; }, 1800);
      } catch (_) {}
    });
  });

  async function hydrateLatestRelease() {
    try {
      const res = await fetch('https://api.github.com/repos/Mohamedredaaa/moshare-releases/releases/latest', {
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (!res.ok) return;
      const rel = await res.json();
      const tag = rel.tag_name;
      if (!tag) return;

      const headerVer = document.getElementById('header-version');
      const relTag = document.getElementById('release-tag');
      if (headerVer) headerVer.textContent = tag;
      if (relTag) relTag.textContent = tag;

      const assets = Array.isArray(rel.assets) ? rel.assets : [];
      const std = assets.find((a) => /standard\.apk$/i.test(a.name));
      const shz = assets.find((a) => /shizuku\.apk$/i.test(a.name));
      const sums = assets.find((a) => /SHA256SUMS\.txt$/i.test(a.name));

      const applyAssetMeta = (asset, linkId, shaBtnId, isHero) => {
        if (!asset?.browser_download_url) return;
        const link = document.getElementById(linkId);
        if (link) link.href = asset.browser_download_url;
        if (isHero) {
          const heroLink = document.getElementById('hero-download-btn');
          if (heroLink) heroLink.href = asset.browser_download_url;
        }
        const shaBtn = document.getElementById(shaBtnId);
        if (!shaBtn) return;
        const rawDigest = typeof asset.digest === 'string' ? asset.digest.replace(/^sha256:/i, '') : '';
        if (/^[a-f0-9]{64}$/i.test(rawDigest)) {
          shaBtn.setAttribute('data-sha', rawDigest);
          shaBtn.textContent = `SHA-256: ${rawDigest.slice(0, 8)}…`;
        } else if (tag !== 'v2.0.3' && sums?.browser_download_url) {
          shaBtn.removeAttribute('data-sha');
          shaBtn.textContent = 'SHA256SUMS.txt';
          shaBtn.onclick = () => window.open(sums.browser_download_url, '_blank', 'noopener');
        }
      };

      applyAssetMeta(std, 'dl-std-link', 'sha-std-btn', true);
      applyAssetMeta(shz, 'dl-shz-link', 'sha-shz-btn', false);
    } catch (_) {
      // Pre-populated verified v2.0.3 defaults remain active offline
    }
  }

  applyLanguage(currentLang);
  hydrateLatestRelease();
})();
