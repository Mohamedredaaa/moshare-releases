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
      navSpeed: 'Speed Engine',
      navScreens: 'Screens',
      navStrengths: 'Engineering',
      navEditions: 'Editions',
      navDownload: 'Download',
      ctaGetApk: 'Get APK',
      heroTitle: 'Transfer at 5 GHz.<br />Zero router. Zero trackers.',
      heroLead:
        'Native Kotlin & Jetpack Compose P2P file transfer, full Android Phone Clone, PC & iPhone Web Share, and Universal APK/XAPK tools — engineered with Zero-Copy TCP and 100% Bank-Safe DEX isolation.',
      heroCtaPrimary: 'Download Signed APK',
      heroCtaSecondary: 'See Live Benchmarks',
      proofSpeedLabel: 'Peak 5 GHz Direct (2.01 GB / 30s)',
      proofDexLabel: 'Standard Bank-Safe DEX',
      proofTestsLabel: 'Verified Unit Tests',
      tabHomeDark: 'Dark Home',
      tabHomeLight: 'Light Home',
      tabHomeAr: 'Arabic RTL',
      tabClone: 'Phone Clone',
      tabWeb: 'Web Share',
      stageCaptionDefault: 'Home (Dark) — Material 3 Expressive Pine & Terracotta',
      speedHeading: 'Built for peak physical throughput, not router bottlenecks.',
      speedSub:
        'Select a transfer path and payload size to compare real-world hardware measurements and protocol behavior across every transport MoShare orchestrates automatically.',
      payloadLabel: 'Payload size',
      blueprintTitle: 'Split Control & Data Plane',
      blueprintSub: 'Every transfer separates cryptographic trust from raw wire velocity.',
      planeControlTitle: 'Pinned Control Channel',
      planeControlDesc:
        'Ephemeral X.509 certificate pinning, constant-time 6-digit PIN/token auth, adaptive hardware profiling, and SQLite resume checkpoints.',
      planeDataTitle: 'Zero-Copy Direct Data Plane',
      planeDataDesc:
        'Bound strictly to the private Direct interface with an ephemeral 256-bit token, configurable 1×–8× streams, and mandatory CRC32C on every APK split.',
      hwProofTitle: 'Live Hardware Proof',
      hwProofText:
        '2.01 GB (16 items) in 30s • 67.8 MB/s avg • 95.0 MB/s peak • Direct 5 GHz Wi-Fi 6 • Zero Router.',
      hwProofCta: 'Tap to inspect screenshot ↗',
      galleryHeading: 'Every workflow, captured live on v2.0.3.',
      gallerySub:
        'Click any screen to inspect full-resolution Material 3 Expressive craft, stripped of redundant copy and cluttered modals.',
      shotPickerTitle: 'Smart Content Picker & 1×–8× Streams',
      shotPickerDesc:
        'Browse installed apps with real launcher icons, photos, videos, music, and folders. Override parallel workers from strict one-by-one (1×) up to 8× inside Tune.',
      shotConnectTitle: 'Unified Smart Connect',
      shotConnectDesc:
        'Merges Wi-Fi Aware, BLE OOB, and mDNS into one card per physical phone — hiding duplicate Quick Share and offline echoes.',
      shotCloneTitle: 'Full Phone Clone',
      shotCloneDesc:
        'Move every app split, media library, and custom folder in one run with granular sub-pickers and isolated selection state.',
      shotWebTitle: 'PC & iPhone Web Share',
      shotWebDesc:
        'Embedded HTTP portal over Same Wi-Fi or private Direct Hotspot with QR auth, PIN guard, and conflict-locked resumable uploads.',
      shotApkTitle: 'Universal APK / XAPK Suite',
      shotApkDesc:
        'Extract split bundles into .xapk or .apks, inspect .apk/.xapk/.apks/.apkm/.zip packages for ABI & Android version compatibility, and audit Received APK health.',
      shotRtlTitle: 'Native Bilingual Arabic RTL',
      shotRtlDesc:
        'One-tap EN ↔ AR toggle with mirrored icons, proper LTR isolation for IPs/PINs/speeds, and automated unit-test parity on every string.',
      strengthsHeading: 'Engineered like infrastructure, not a disposable utility.',
      strengthsSub:
        '38,319 lines of modular Kotlin across 15 packages, audited by multi-model adversarial security review and backed by 241 passing automated unit tests.',
      str1Title: 'Compile-time Bank-Safe isolation',
      str1Body:
        'Banking apps aggressively block devices running accessibility, SMS, Call Log, or Shizuku hooks. MoShare splits into two dedicated Gradle flavors: the standard APK compiles out every privileged API and migrator at build time, verified on every release by scanning every classes*.dex binary (BANK_SAFE_HITS=0).',
      str2Title: 'Zero corrupt APKs, even on parallel retries',
      str2Body:
        'Every APK and split bundle enforces hardware/slicing-by-8 CRC32C checks, per-package synchronized stale-split cleanup so old versionCode leftovers never break PackageInstaller, and a dedicated isPartialRetry control flag so retrying a single failed split preserves already-received base.apk and sibling splits.',
      str2Fact1Label: 'Integrity checksum',
      str2Fact2Label: 'Stream modes',
      str2Fact3Label: 'Interrupted resume',
      str2Fact4Label: 'Public folder layout',
      str3Title: 'Hardened Omni-Connect & Quick Share interop',
      str3Body:
        'MoShare speaks native Android Quick Share (_FC9F5ED42C8A._tcp.) using UKEY2 + D2D encryption while strictly rejecting undeclared PAYLOAD_TYPE_FILE IDs and capping pre-approval BYTES memory at 1 MB. BLE OOB prefetches are Mutex-serialized with 20s failure backoff and automatic SSID-only fallback if an OEM BSSID differs.',
      str3Fact1Label: 'Android compatibility',
      str3Fact2Label: 'Quick Share crypto',
      str3Fact3Label: 'Kotlin source footprint',
      str3Fact4Label: 'Test coverage',
      editionsHeading: 'Two signed editions. One clean codebase.',
      editionsSub:
        'Pick the Bank-Safe Standard edition for everyday sharing, or the Shizuku edition when migrating full app data and silent split installs.',
      colCapability: 'Capability',
      colStandard: 'Standard (Bank-Safe)',
      colShizuku: 'Shizuku Edition',
      rowBankSafe: '100% Bank-Safe DEX (zero Shizuku / SMS / Call Log)',
      rowDirect: '5 GHz Direct Turbo, Wi-Fi Aware, BLE OOB & TLS 1.3 LAN',
      rowWebQs: 'PC & iPhone Web Share + Quick Share Interop',
      rowApkSuite: 'APK Extractor (.apk/.xapk/.apks) & Universal Installer',
      rowBatchInstall: 'Silent batch split-APK install & /Android/data + OBB restore',
      rowHomeLayout: 'Home screen layout snapshot & system settings clone',
      valVerified: 'Verified (0 hits)',
      valPrivileged: 'Privileged build',
      valIncluded: 'Included',
      valSaf: 'Standard / SAF',
      valShizukuAuto: 'Shizuku Accelerated',
      valGuide: 'Wallpapers + Guide',
      valFullSnapshot: 'Full Snapshot',
      downloadHeading: 'Download official signed APKs.',
      downloadSub:
        'Every build is signed with MoShare’s release key, ships with SHA-256 verification sums, and receives automatic in-app OTA updates from GitHub Releases.',
      dlStdTitle: 'Standard Edition',
      dlRecommended: 'Recommended',
      dlStdDesc:
        '100% Bank-Safe DEX verified. Full 5 GHz Direct Turbo, Phone Clone, Web Share, Quick Share, and APK/XAPK suite.',
      dlStdBtn: 'Download Standard APK',
      dlShzTitle: 'Shizuku Edition',
      dlPower: 'Power Users',
      dlShzDesc:
        'Adds Shizuku-powered silent batch split-APK installation, direct /Android/data & OBB transfer, and Home layout snapshots.',
      dlShzBtn: 'Download Shizuku APK',
      footerTag: 'Built with Kotlin, Jetpack Compose & Material 3 by Mohamed Reda.',
      footerReleases: 'All Releases',
      footerRepo: 'GitHub Repository',
      badgeLive: 'Measured Live',
      badgeNoRouter: 'No Router',
      copied: 'Copied SHA-256',
    },
    ar: {
      skip: 'تخطي إلى المحتوى',
      navSpeed: 'محرك السرعة',
      navScreens: 'الشاشات',
      navStrengths: 'الهندسة',
      navEditions: 'النسختان',
      navDownload: 'التحميل',
      ctaGetApk: 'تحميل APK',
      heroTitle: 'انقل بسرعة 5 GHz.<br />بدون راوتر. بدون إعلانات.',
      heroLead:
        'تطبيق أندرويد أصلي بـ Kotlin و Jetpack Compose للنقل المباشر فائق السرعة، واستنساخ الهاتف الكامل، ومشاركة الويب للكمبيوتر والآيفون، وأدوات APK/XAPK — بمحرك Zero-Copy وعزل Bank-Safe 100%.',
      heroCtaPrimary: 'تحميل النسخة الرسمية',
      heroCtaSecondary: 'شاهد قياسات السرعة',
      proofSpeedLabel: 'ذروة 5 GHz مباشر (2.01 GB في 30 ث)',
      proofDexLabel: 'فحص أمان البنوك (DEX)',
      proofTestsLabel: 'اختبارات الوحدات الناجحة',
      tabHomeDark: 'داكن',
      tabHomeLight: 'فاتح',
      tabHomeAr: 'عربي RTL',
      tabClone: 'الاستنساخ',
      tabWeb: 'مشاركة الويب',
      stageCaptionDefault: 'الرئيسية (داكن) — هوية الصنوبر والطين بلغة Material 3',
      speedHeading: 'مبني لأقصى سرعة فعلية، بعيداً عن اختناق الراوتر.',
      speedSub:
        'حرّك شريط حجم الملفات لتقارن وقت النقل الواقعي عبر كل طرق النقل التي يديرها MoShare تلقائياً.',
      payloadLabel: 'حجم البيانات',
      blueprintTitle: 'فصل قناة التحكم عن قناة البيانات',
      blueprintSub: 'كل عملية نقل تفصل التشفير والمصادقة عن التدفق الخام عالي السرعة.',
      planeControlTitle: 'قناة تحكم مشفرة TLS 1.3',
      planeControlDesc:
        'تثبيت بصمة شهادة X.509، ومصادقة PIN/Token بزمن ثابت، وتحليل عتاد الجهازين، ونقاط استكمال SQLite.',
      planeDataTitle: 'قناة بيانات Zero-Copy مباشرة',
      planeDataDesc:
        'مربوطة حصرياً بشبكة الاتصال المباشر برمز 256-bit مؤقت، مع اختيار المسارات 1×–8× وفحص CRC32C إلزامي لكل APK.',
      hwProofTitle: 'إثبات القياس الفعلي',
      hwProofText:
        '2.01 GB (16 ملفاً) في 30 ثانية • متوسط 67.8 MB/s • ذروة 95.0 MB/s • Direct 5 GHz Wi-Fi 6 بدون راوتر.',
      hwProofCta: 'اضغط لتكبير لقطة الشاشة ↗',
      galleryHeading: 'كل شاشات الإصدار v2.0.3 مصوّرة من التطبيق الحقيقي.',
      gallerySub:
        'اضغط على أي شاشة لتكبيرها بدقة كاملة واستعراض بساطة الواجهة بدون نصوص مكررة أو تعقيد.',
      shotPickerTitle: 'اختيار ذكي للمحتوى ومسارات 1×–8×',
      shotPickerDesc:
        'استعرض التطبيقات بأيقوناتها الحقيقية والصور والفيديوهات والمجلدات، وتحكم بعدد المسارات من ملف بملف (1×) حتى 8×.',
      shotConnectTitle: 'اتصال موحّد ذكي',
      shotConnectDesc:
        'يدمج Wi-Fi Aware و BLE و الواي فاي في كارت واحد لكل جهاز ويختار أسرع رابط تلقائياً بدون تكرار.',
      shotCloneTitle: 'استنساخ الهاتف بالكامل',
      shotCloneDesc:
        'انقل كل التطبيقات بحزمها المقسمة والوسائط والمجلدات بضغطة واحدة مع إمكانية التخصيص الفرعي والوقت المتوقع.',
      shotWebTitle: 'مشاركة الويب للكمبيوتر والآيفون',
      shotWebDesc:
        'بوابة متصفح مدمجة عبر الواي فاي أو الهوتسبوت المباشر برمز QR و PIN مع استكمال الرفع عند الانقطاع.',
      shotApkTitle: 'أدوات APK / XAPK الشاملة',
      shotApkDesc:
        'استخرج التطبيقات بصيغ .xapk أو .apks، وافحص التوافق مع المعالج وإصدار أندرويد قبل التثبيت مع فحص صحة الملفات.',
      shotRtlTitle: 'دعم عربي أصلي كامل RTL',
      shotRtlDesc:
        'تبديل فوري بين العربية والإنجليزية مع انعكاس كامل للواجهة وعزل صحيح للأرقام وعناوين IP.',
      strengthsHeading: 'مبني كبنية هندسية متكاملة، وليس مجرد أداة سريعة.',
      strengthsSub:
        '38,319 سطر Kotlin منظم عبر 15 حزمة، تمت مراجعته أمنياً بمجلس متعدد الموديلات ومغطى بـ 241 اختبار وحدة ناجح.',
      str1Title: 'عزل تام لحماية تطبيقات البنوك وقت البناء',
      str1Body:
        'تطبيقات البنوك ترفض العمل عند وجود صلاحيات أو مكتبات Shizuku أو SMS. لذلك يُبنى MoShare بنسختين مستقلتين: نسخة Standard تُزيل كل الشيفرات الحساسة تماماً من ملفات DEX، وتُفحص آلياً مع كل إصدار (BANK_SAFE_HITS=0).',
      str2Title: 'صفر تطبيقات تالفة حتى مع إعادة المحاولة المتوازية',
      str2Body:
        'كل ملف APK وحزمة Split تخضع لفحص CRC32C الإلزامي، وتنظيف متزامن لبقايا الإصدارات القديمة، وعلم isPartialRetry لضمان عدم مسح base.apk عند إعادة محاولة ملف واحد.',
      str2Fact1Label: 'التحقق من السلامة',
      str2Fact2Label: 'أوضاع المسارات',
      str2Fact3Label: 'استئناف الانقطاع',
      str2Fact4Label: 'مجلد الحفظ العام',
      str3Title: 'اتصال Omni-Connect وتوافق Quick Share محصّن',
      str3Body:
        'يدعم بروتوكول Quick Share الأصلي بتشفير UKEY2 + D2D مع رفض صارم لأي ملفات غير مصرّح بها وحد 1 MB للذاكرة قبل الموافقة، وجلب BLE متسلسل بـ Mutex وحماية ضد throttling.',
      str3Fact1Label: 'دعم إصدارات أندرويد',
      str3Fact2Label: 'تشفير Quick Share',
      str3Fact3Label: 'حجم كود Kotlin',
      str3Fact4Label: 'الاختبارات الآلية',
      editionsHeading: 'نسختان موقّعتان. كود واحد نظيف.',
      editionsSub:
        'اختر نسخة Standard الآمنة للبنوك للاستخدام اليومي، أو نسخة Shizuku لنقل بيانات التطبيقات والتثبيت الصامت.',
      colCapability: 'الميزة',
      colStandard: 'نسخة Standard (آمنة للبنوك)',
      colShizuku: 'نسخة Shizuku',
      rowBankSafe: 'عزل DEX آمن 100% للبنوك (بدون Shizuku / SMS / مكالمات)',
      rowDirect: 'نقل مباشر 5 GHz و Wi-Fi Aware و BLE و واي فاي TLS 1.3',
      rowWebQs: 'مشاركة الويب (كمبيوتر وآيفون) + التوافق مع Quick Share',
      rowApkSuite: 'استخراج التطبيقات (.apk/.xapk/.apks) والتثبيت الشامل',
      rowBatchInstall: 'تثبيت صامت جماعي واستعادة /Android/data و OBB',
      rowHomeLayout: 'لقطة ترتيب الشاشة الرئيسية واستنساخ إعدادات النظام',
      valVerified: 'موثّق (0 تعارض)',
      valPrivileged: 'نسخة بصلاحيات إضافية',
      valIncluded: 'متاح',
      valSaf: 'قياسي / SAF',
      valShizukuAuto: 'مسرّع عبر Shizuku',
      valGuide: 'الخلفيات + دليل',
      valFullSnapshot: 'لقطة كاملة',
      downloadHeading: 'حمّل النسخ الرسمية الموقّعة.',
      downloadSub:
        'كل إصدار موقّع بالمفتاح الرسمي ومرفق بملف التحقق SHA-256 ويستقبل التحديثات تلقائياً داخل التطبيق عبر GitHub Releases.',
      dlStdTitle: 'نسخة Standard',
      dlRecommended: 'موصى بها',
      dlStdDesc:
        'آمنة 100% مع تطبيقات البنوك. تضم النقل المباشر 5 GHz، استنساخ الهاتف، مشاركة الويب، Quick Share، وأدوات APK/XAPK.',
      dlStdBtn: 'تحميل نسخة Standard',
      dlShzTitle: 'نسخة Shizuku',
      dlPower: 'للمتقدمين',
      dlShzDesc:
        'تضيف التثبيت الصامت الجماعي للتطبيقات المقسمة، ونقل /Android/data و OBB، ولقطة الشاشة الرئيسية عبر Shizuku.',
      dlShzBtn: 'تحميل نسخة Shizuku',
      footerTag: 'تم تطويره بـ Kotlin و Jetpack Compose و Material 3 بواسطة محمد رضا.',
      footerReleases: 'كل الإصدارات',
      footerRepo: 'مستودع GitHub',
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
      nameEn: '5 GHz Direct Turbo (Wi-Fi 6 • 4 Streams)',
      nameAr: 'نقل مباشر 5 GHz تيربو (Wi-Fi 6 • 4 مسارات)',
      mbps: 67.8,
      range: '95.0 peak / 67.8 avg MB/s',
      noRouter: true,
      measured: true,
    },
    {
      nameEn: 'USB-C Direct (Tethering / RNDIS)',
      nameAr: 'كابل USB-C مباشر',
      mbps: 65,
      range: '40–90+ MB/s',
      noRouter: true,
      measured: false,
    },
    {
      nameEn: '5 GHz Personal Hotspot (80 MHz)',
      nameAr: 'هوتسبوت شخصي 5 GHz (80 MHz)',
      mbps: 55,
      range: '35–80+ MB/s',
      noRouter: true,
      measured: false,
    },
    {
      nameEn: 'Wi-Fi Aware (NAN 5 GHz)',
      nameAr: 'Wi-Fi Aware 5 GHz (فوري)',
      mbps: 40,
      range: '25–60 MB/s',
      noRouter: true,
      measured: false,
    },
    {
      nameEn: 'Same Wi-Fi (5 GHz Router • TLS 1.3)',
      nameAr: 'نفس الواي فاي 5 GHz (مشفر TLS 1.3)',
      mbps: 38,
      range: '25–55 MB/s',
      noRouter: false,
      measured: false,
    },
    {
      nameEn: 'PC & iPhone Web Share (5 GHz)',
      nameAr: 'مشاركة الويب للكمبيوتر والآيفون',
      mbps: 32,
      range: '20–50 MB/s',
      noRouter: false,
      measured: false,
    },
    {
      nameEn: 'Direct LocalOnlyHotspot (OEM 2.4 GHz)',
      nameAr: 'هوتسبوت مباشر (قيد OEM 2.4 GHz)',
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
