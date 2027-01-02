(() => {
  const OWNER = "erikpuw";

  // Ngôn ngữ của trang và các múi giờ tự chọn ngôn ngữ đó. Máy ở nơi khác dùng tiếng Anh.
  const LANGS = {
    vi: { name: "Tiếng Việt", tag: "vi", zones: ["Asia/Ho_Chi_Minh", "Asia/Saigon"] },
    en: { name: "English", tag: "en", zones: [] },
    ch: { name: "简体中文", tag: "zh-CN", zones: ["Asia/Shanghai", "Asia/Urumqi", "Asia/Chongqing", "Asia/Harbin", "Asia/Kashgar"] },
    jp: { name: "日本語", tag: "ja", zones: ["Asia/Tokyo"] },
    kr: { name: "한국어", tag: "ko", zones: ["Asia/Seoul"] },
    th: { name: "ไทย", tag: "th", zones: ["Asia/Bangkok"] },
    es: { name: "Español", tag: "es", zones: ["Europe/Madrid", "Atlantic/Canary", "Africa/Ceuta", "America/Mexico_City", "America/Monterrey", "America/Tijuana", "America/Cancun", "America/Merida", "America/Bogota", "America/Lima", "America/Santiago", "America/Argentina/Buenos_Aires", "America/Caracas", "America/Guayaquil", "America/La_Paz", "America/Asuncion", "America/Montevideo", "America/Havana", "America/Santo_Domingo", "America/Guatemala", "America/Costa_Rica", "America/Panama", "America/Managua", "America/Tegucigalpa", "America/El_Salvador"] },
    pt: { name: "Português", tag: "pt", zones: ["Europe/Lisbon", "Atlantic/Madeira", "Atlantic/Azores", "America/Sao_Paulo", "America/Fortaleza", "America/Recife", "America/Bahia", "America/Belem", "America/Manaus", "America/Cuiaba", "America/Campo_Grande", "America/Porto_Velho", "America/Rio_Branco", "America/Araguaina", "America/Maceio", "America/Noronha", "Africa/Luanda", "Africa/Maputo"] },
    de: { name: "Deutsch", tag: "de", zones: ["Europe/Berlin", "Europe/Busingen", "Europe/Vienna", "Europe/Zurich"] },
    ru: { name: "Русский", tag: "ru", zones: ["Europe/Moscow", "Europe/Kaliningrad", "Europe/Samara", "Europe/Volgograd", "Europe/Saratov", "Europe/Astrakhan", "Europe/Ulyanovsk", "Europe/Kirov", "Asia/Yekaterinburg", "Asia/Omsk", "Asia/Novosibirsk", "Asia/Barnaul", "Asia/Tomsk", "Asia/Novokuznetsk", "Asia/Krasnoyarsk", "Asia/Irkutsk", "Asia/Chita", "Asia/Yakutsk", "Asia/Khandyga", "Asia/Vladivostok", "Asia/Ust-Nera", "Asia/Magadan", "Asia/Sakhalin", "Asia/Srednekolymsk", "Asia/Kamchatka", "Asia/Anadyr", "Europe/Minsk"] },
    fr: { name: "Français", tag: "fr", zones: ["Europe/Paris", "Europe/Monaco", "Indian/Reunion", "America/Martinique", "America/Guadeloupe", "America/Cayenne", "Pacific/Tahiti", "Pacific/Noumea"] },
  };

  const UI_TEXT = {
    vi: {
      download: "Tải xuống",
      comingSoon: "Sắp ra mắt",
      githubBtn: "GitHub",
      sourceBtn: "Xem trên GitHub",
      starsLabel: "Stars",
      forksLabel: "Forks",
      downloadsLabel: "Lượt tải",
      copyright: "© 2026 erikpuw. Bảo lưu mọi quyền.",
      themeLabel: "Đổi giao diện sáng tối",
      langLabel: "Ngôn ngữ",
      contactLabel: "Liên hệ",
      contactCopied: "Đã chép",
    },
    en: {
      download: "Download",
      comingSoon: "Coming soon",
      githubBtn: "GitHub",
      sourceBtn: "View on GitHub",
      starsLabel: "Stars",
      forksLabel: "Forks",
      downloadsLabel: "Downloads",
      copyright: "© 2026 erikpuw. All rights reserved.",
      themeLabel: "Toggle light/dark theme",
      langLabel: "Language",
      contactLabel: "Contact",
      contactCopied: "Copied",
    },
    ch: {
      download: "下载",
      comingSoon: "即将推出",
      githubBtn: "GitHub",
      sourceBtn: "在 GitHub 上查看",
      starsLabel: "星标",
      forksLabel: "复刻",
      downloadsLabel: "下载量",
      copyright: "© 2026 erikpuw 保留所有权利。",
      themeLabel: "切换浅色/深色主题",
      langLabel: "语言",
      contactLabel: "联系",
      contactCopied: "已复制",
    },
    jp: {
      download: "ダウンロード",
      comingSoon: "近日公開",
      githubBtn: "GitHub",
      sourceBtn: "GitHubで見る",
      starsLabel: "スター",
      forksLabel: "フォーク",
      downloadsLabel: "ダウンロード数",
      copyright: "© 2026 erikpuw. 無断転載を禁じます。",
      themeLabel: "ライト/ダークテーマを切り替え",
      langLabel: "言語",
      contactLabel: "お問い合わせ",
      contactCopied: "コピーしました",
    },
    kr: {
      download: "다운로드",
      comingSoon: "출시 예정",
      githubBtn: "GitHub",
      sourceBtn: "GitHub에서 보기",
      starsLabel: "스타",
      forksLabel: "포크",
      downloadsLabel: "다운로드 수",
      copyright: "© 2026 erikpuw. 모든 권리 보유.",
      themeLabel: "라이트/다크 테마 전환",
      langLabel: "언어",
      contactLabel: "문의하기",
      contactCopied: "복사됨",
    },
    th: {
      download: "ดาวน์โหลด",
      comingSoon: "เร็ว ๆ นี้",
      githubBtn: "GitHub",
      sourceBtn: "ดูบน GitHub",
      starsLabel: "ดาว",
      forksLabel: "ฟอร์ก",
      downloadsLabel: "ยอดดาวน์โหลด",
      copyright: "© 2026 erikpuw สงวนลิขสิทธิ์",
      themeLabel: "สลับธีมสว่าง/มืด",
      langLabel: "ภาษา",
      contactLabel: "ติดต่อ",
      contactCopied: "คัดลอกแล้ว",
    },
    es: {
      download: "Descargar",
      comingSoon: "Próximamente",
      githubBtn: "GitHub",
      sourceBtn: "Ver en GitHub",
      starsLabel: "Estrellas",
      forksLabel: "Forks",
      downloadsLabel: "Descargas",
      copyright: "© 2026 erikpuw. Todos los derechos reservados.",
      themeLabel: "Cambiar tema claro/oscuro",
      langLabel: "Idioma",
      contactLabel: "Contacto",
      contactCopied: "Copiado",
    },
    pt: {
      download: "Baixar",
      comingSoon: "Em breve",
      githubBtn: "GitHub",
      sourceBtn: "Ver no GitHub",
      starsLabel: "Estrelas",
      forksLabel: "Forks",
      downloadsLabel: "Downloads",
      copyright: "© 2026 erikpuw. Todos os direitos reservados.",
      themeLabel: "Alternar tema claro/escuro",
      langLabel: "Idioma",
      contactLabel: "Contato",
      contactCopied: "Copiado",
    },
    de: {
      download: "Herunterladen",
      comingSoon: "Demnächst",
      githubBtn: "GitHub",
      sourceBtn: "Auf GitHub ansehen",
      starsLabel: "Sterne",
      forksLabel: "Forks",
      downloadsLabel: "Downloads",
      copyright: "© 2026 erikpuw. Alle Rechte vorbehalten.",
      themeLabel: "Helles/dunkles Design umschalten",
      langLabel: "Sprache",
      contactLabel: "Kontakt",
      contactCopied: "Kopiert",
    },
    ru: {
      download: "Скачать",
      comingSoon: "Скоро",
      githubBtn: "GitHub",
      sourceBtn: "Открыть на GitHub",
      starsLabel: "Звёзды",
      forksLabel: "Форки",
      downloadsLabel: "Загрузки",
      copyright: "© 2026 erikpuw. Все права защищены.",
      themeLabel: "Переключить светлую/тёмную тему",
      langLabel: "Язык",
      contactLabel: "Контакт",
      contactCopied: "Скопировано",
    },
    fr: {
      download: "Télécharger",
      comingSoon: "Bientôt",
      githubBtn: "GitHub",
      sourceBtn: "Voir sur GitHub",
      starsLabel: "Étoiles",
      forksLabel: "Forks",
      downloadsLabel: "Téléchargements",
      copyright: "© 2026 erikpuw. Tous droits réservés.",
      themeLabel: "Basculer le thème clair/sombre",
      langLabel: "Langue",
      contactLabel: "Contact",
      contactCopied: "Copié",
    },
  };

  const HOME_TEXT = {
    vi: {
      eyebrow: "PHẦN MỀM CHO WINDOWS",
      line1: "Windows đẹp hơn,",
      line2: "máy vẫn nhẹ.",
      sub1: "AI, tùy biến, giải trí và công cụ hệ thống. Chạy mượt, ít tốn tài nguyên.",
      sub2: "Phần mềm do người Việt Nam phát triển.",
      thanks: "Cảm ơn bạn đã ủng hộ — đây là động lực để mình tiếp tục phát triển.",
    },
    en: {
      eyebrow: "SOFTWARE FOR WINDOWS",
      line1: "Prettier Windows,",
      line2: "same fast PC.",
      sub1: "AI, customization, entertainment and system tools. Smooth and light on resources.",
      sub2: "Software built in Vietnam.",
      thanks: "Thank you for your support — it keeps me motivated to keep building.",
    },
    ch: {
      eyebrow: "WINDOWS 软件",
      line1: "Windows 更美，",
      line2: "电脑依然轻快。",
      sub1: "AI、个性化、娱乐和系统工具，运行流畅，占用资源少。",
      sub2: "越南开发的软件。",
      thanks: "感谢你的支持，这是我持续开发的动力。",
    },
    jp: {
      eyebrow: "WINDOWS向けソフトウェア",
      line1: "もっと美しく、",
      line2: "ずっと軽快に。",
      sub1: "AI、カスタマイズ、エンタメ、システムツール。なめらかに動き、PCに負担をかけません。",
      // \u200b: chỗ được phép xuống dòng.
      sub2: "ベトナムで開発された\u200bソフトウェアです。",
      thanks: "応援ありがとうございます。開発を続ける原動力になっています。",
    },
    kr: {
      eyebrow: "WINDOWS용 소프트웨어",
      line1: "더 예쁜 Windows,",
      line2: "여전히 가벼운 PC.",
      sub1: "AI, 꾸미기, 엔터테인먼트, 시스템 도구. 부드럽게 실행되고 리소스를 적게 씁니다.",
      sub2: "베트남에서 개발한 소프트웨어입니다.",
      thanks: "응원해 주셔서 감사합니다. 계속 개발해 나가는 큰 힘이 됩니다.",
    },
    th: {
      eyebrow: "ซอฟต์แวร์สำหรับ WINDOWS",
      line1: "Windows สวยขึ้น",
      line2: "เครื่องยังลื่น",
      sub1: "AI การปรับแต่ง ความบันเทิง และเครื่องมือระบบ ทำงานลื่นไหล ใช้ทรัพยากรน้อย",
      sub2: "ซอฟต์แวร์ที่พัฒนาในเวียดนาม",
      thanks: "ขอบคุณสำหรับการสนับสนุน เป็นกำลังใจสำคัญในการพัฒนาต่อไป",
    },
    es: {
      eyebrow: "SOFTWARE PARA WINDOWS",
      line1: "Windows más bonito,",
      line2: "igual de rápido.",
      sub1: "IA, personalización, entretenimiento y herramientas del sistema. Fluido y ligero.",
      sub2: "Software desarrollado en Vietnam.",
      thanks: "Gracias por tu apoyo, es lo que me motiva a seguir creando.",
    },
    pt: {
      eyebrow: "SOFTWARE PARA WINDOWS",
      line1: "Windows mais bonito,",
      line2: "igualmente rápido.",
      sub1: "IA, personalização, entretenimento e ferramentas do sistema. Fluido e leve.",
      sub2: "Software desenvolvido no Vietnã.",
      thanks: "Obrigado pelo apoio — é o que me motiva a continuar criando.",
    },
    de: {
      eyebrow: "SOFTWARE FÜR WINDOWS",
      line1: "Schöneres Windows,",
      line2: "genauso schnell.",
      sub1: "KI, Anpassung, Unterhaltung und Systemwerkzeuge. Flüssig und ressourcenschonend.",
      sub2: "Software aus Vietnam.",
      thanks: "Danke für deine Unterstützung — sie motiviert mich, weiterzuentwickeln.",
    },
    ru: {
      eyebrow: "ПРОГРАММЫ ДЛЯ WINDOWS",
      line1: "Красивее Windows,",
      line2: "всё так же быстро.",
      sub1: "ИИ, персонализация, развлечения и системные утилиты. Плавно и легко для ПК.",
      sub2: "Программы, созданные во Вьетнаме.",
      thanks: "Спасибо за поддержку — это вдохновляет развивать приложения дальше.",
    },
    fr: {
      eyebrow: "LOGICIELS POUR WINDOWS",
      line1: "Windows plus beau,",
      line2: "toujours aussi fluide.",
      sub1: "IA, personnalisation, divertissement et outils système. Léger et rapide.",
      sub2: "Logiciels développés au Vietnam.",
      thanks: "Merci pour votre soutien — c'est ce qui me motive à continuer.",
    },
  };

  const HOME_SVG = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h5v-6h4v6h5V9.5"/></svg>`;

  const CHECK_SVG = `<svg class="lang-check" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7"/></svg>`;

  const ALL_APPS = [
    {
      id: "home",
      isHome: true,
      dockLabel: "Home",
      accentLight: "#2563EB",
      accentDark: "#38BDF8",
      softLight: "rgba(37, 99, 235, 0.12)",
      softDark: "rgba(56, 189, 248, 0.16)",
      tintLight: "#F4F7FC",
      tintDark: "#090D16",
    },
    {
      id: "puw_notch",
      link: "puwnotch",
      repo: "puw_notch",
      hasRelease: true,
      name: "PUW Notch",
      dockLabel: "PUW Notch",
      icon: "icons/puw-notch.png",
      accentLight: "#2563EB",
      accentDark: "#60A5FA",
      softLight: "rgba(37, 99, 235, 0.12)",
      softDark: "rgba(96, 165, 250, 0.16)",
      tintLight: "#F2F6FC",
      tintDark: "#090D16",
      vi: {
        line1: "Chiếc notch kiểu Dynamic Island",
        line2: "cho Windows.",
        intro: "Nhạc, việc cần làm, thông báo, thời tiết, lịch và một chú robot nhỏ nằm gọn ở mép trên màn hình. Miễn phí, mã nguồn mở, viết bằng Rust.",
      },
      en: {
        line1: "A Dynamic Island-style notch",
        line2: "for Windows.",
        intro: "Music, tasks, notifications, weather, a calendar, and a small robot tucked into the top edge of your screen. Free, open source, written in Rust.",
      },
      ch: {
        line1: "灵动岛风格的刘海栏，",
        line2: "专为 Windows 打造。",
        intro: "音乐、待办、通知、天气、日历，还有一个小机器人，都收在屏幕顶部边缘。免费、开源，使用 Rust 编写。",
      },
      jp: {
        line1: "Dynamic Island風のノッチを",
        line2: "Windowsに。",
        intro: "音楽、タスク、通知、天気、カレンダー、そして小さなロボットが画面の上端に収まります。無料のオープンソースで、Rust製です。",
      },
      kr: {
        line1: "Dynamic Island 스타일 노치를",
        line2: "Windows에서.",
        intro: "음악, 할 일, 알림, 날씨, 캘린더, 그리고 작은 로봇이 화면 위쪽 가장자리에 쏙 들어갑니다. 무료 오픈 소스이며 Rust로 작성했습니다.",
      },
      th: {
        line1: "Notch สไตล์ Dynamic Island",
        line2: "สำหรับ Windows",
        intro: "เพลง งานที่ต้องทำ การแจ้งเตือน สภาพอากาศ ปฏิทิน และหุ่นยนต์ตัวเล็ก อยู่ที่ขอบบนของหน้าจอ ฟรี โอเพนซอร์ส เขียนด้วย Rust",
      },
      es: {
        line1: "Un notch estilo Dynamic Island",
        line2: "para Windows.",
        intro: "Música, tareas, notificaciones, clima, calendario y un pequeño robot en el borde superior de la pantalla. Gratis, de código abierto y escrito en Rust.",
      },
      pt: {
        line1: "Um notch estilo Dynamic Island",
        line2: "para Windows.",
        intro: "Música, tarefas, notificações, clima, calendário e um pequeno robô na borda superior da tela. Grátis, código aberto e escrito em Rust.",
      },
      de: {
        line1: "Eine Notch im Dynamic-Island-Stil",
        line2: "für Windows.",
        intro: "Musik, Aufgaben, Benachrichtigungen, Wetter, Kalender und ein kleiner Roboter am oberen Bildschirmrand. Kostenlos, Open Source und in Rust geschrieben.",
      },
      ru: {
        line1: "Вырез в стиле Dynamic Island",
        line2: "для Windows.",
        intro: "Музыка, задачи, уведомления, погода, календарь и маленький робот у верхнего края экрана. Бесплатно, с открытым исходным кодом, на Rust.",
      },
      fr: {
        line1: "Une encoche style Dynamic Island",
        line2: "pour Windows.",
        intro: "Musique, tâches, notifications, météo, calendrier et un petit robot en haut de l’écran. Gratuit, open source et écrit en Rust.",
      },
      media: [
        {
          label: { vi: "Mở & thu gọn", en: "Open & close", ch: "展开与收起", jp: "開閉", kr: "열기/접기", th: "เปิดและย่อ", es: "Abrir y cerrar", pt: "Abrir e fechar", de: "Öffnen & schließen", ru: "Открыть/свернуть", fr: "Ouvrir et fermer" },
          src: "media/notch-intro-en.webp",
          animated: true,
        },
        {
          label: { vi: "Kiểu kính", en: "Glass styles", ch: "玻璃样式", jp: "ガラスの種類", kr: "유리 스타일", th: "สไตล์กระจก", es: "Estilos de cristal", pt: "Estilos de vidro", de: "Glas-Stile", ru: "Стили стекла", fr: "Styles de verre" },
          src: "media/notch-glass-en.webp",
          animated: true,
        },
        {
          label: { vi: "Mười trang", en: "Ten pages", ch: "十个页面", jp: "10ページ", kr: "10개 페이지", th: "สิบหน้า", es: "Diez páginas", pt: "Dez páginas", de: "Zehn Seiten", ru: "Десять страниц", fr: "Dix pages" },
          src: "media/notch-pages-en.webp",
          animated: true,
        },
        {
          label: { vi: "Thông báo", en: "Alerts", ch: "提醒", jp: "お知らせ", kr: "알림", th: "การแจ้งเตือน", es: "Alertas", pt: "Alertas", de: "Hinweise", ru: "Уведомления", fr: "Alertes" },
          src: "media/notch-banners-en.webp",
          animated: true,
        },
        {
          label: { vi: "Bong bóng", en: "Bubble", ch: "气泡", jp: "バブル", kr: "말풍선", th: "ฟองเล็ก", es: "Burbuja", pt: "Bolha", de: "Blase", ru: "Пузырь", fr: "Bulle" },
          src: "media/notch-bubble-en.webp",
          animated: true,
        },
        {
          label: { vi: "LocalSend", en: "LocalSend", ch: "LocalSend", jp: "LocalSend", kr: "LocalSend", th: "LocalSend", es: "LocalSend", pt: "LocalSend", de: "LocalSend", ru: "LocalSend", fr: "LocalSend" },
          src: "media/notch-localsend-en.webp",
          animated: true,
        },
        {
          label: { vi: "Robot", en: "Robot", ch: "机器人", jp: "ロボット", kr: "로봇", th: "หุ่นยนต์", es: "Robot", pt: "Robô", de: "Roboter", ru: "Робот", fr: "Robot" },
          src: "media/notch-robot-en.webp",
          animated: true,
        },
        {
          label: { vi: "Duyệt AI", en: "AI approvals", ch: "AI 审批", jp: "AIの承認", kr: "AI 승인", th: "อนุมัติ AI", es: "Aprobaciones IA", pt: "Aprovações IA", de: "KI-Freigaben", ru: "Подтверждения ИИ", fr: "Validations IA" },
          src: "media/notch-approve-en.webp?v=2",
          animated: true,
        },
        {
          label: { vi: "Nhẹ máy", en: "Lightweight", ch: "轻量", jp: "軽量", kr: "가벼움", th: "เบาเครื่อง", es: "Ligero", pt: "Leve", de: "Leichtgewichtig", ru: "Лёгкость", fr: "Léger" },
          src: "media/notch-light-en.webp?v=2",
          animated: true,
        },
      ],
    },
    {
      id: "jarvis-windows",
      repo: "jarvis-windows",
      hidden: true,
      hasRelease: false,
      name: "JARVIS",
      dockLabel: "JARVIS",
      icon: "icons/jarvis.png",
      accentLight: "#1F7A3E",
      accentDark: "#4ADE80",
      softLight: "rgba(31, 122, 62, 0.12)",
      softDark: "rgba(74, 222, 128, 0.15)",
      tintLight: "#EFF6EE",
      tintDark: "#09120D",
      vi: {
        line1: "Just A Rather Very",
        line2: "Intelligent System.",
        intro: "Trợ lý AI đa năng, giọng nói tiếng Việt, bảo mật đa người dùng và hoàn toàn cục bộ (Local-First).",
      },
      en: {
        line1: "Just A Rather Very",
        line2: "Intelligent System.",
        intro: "A versatile, local-first Vietnamese voice AI assistant with multi-user security and autonomous cognitive evolution.",
      },
      ch: {
        line1: "Just A Rather Very",
        line2: "Intelligent System.",
        intro: "多功能 AI 助手，支持越南语语音和多用户安全保护，完全在本地运行。",
      },
      jp: {
        line1: "Just A Rather Very",
        line2: "Intelligent System.",
        intro: "ベトナム語音声に対応した多機能AIアシスタント。複数ユーザーのセキュリティを備え、すべてローカルで動作します。",
      },
      kr: {
        line1: "Just A Rather Very",
        line2: "Intelligent System.",
        intro: "베트남어 음성을 지원하는 다기능 AI 비서입니다. 다중 사용자 보안을 갖추고 모두 로컬에서 실행됩니다.",
      },
      th: {
        line1: "Just A Rather Very",
        line2: "Intelligent System.",
        intro: "ผู้ช่วย AI อเนกประสงค์ รองรับเสียงภาษาเวียดนาม มีความปลอดภัยสำหรับผู้ใช้หลายคน และทำงานในเครื่องทั้งหมด",
      },
      es: {
        line1: "Just A Rather Very",
        line2: "Intelligent System.",
        intro: "Un asistente de IA por voz en vietnamita, versátil y local, con seguridad multiusuario.",
      },
      pt: {
        line1: "Just A Rather Very",
        line2: "Intelligent System.",
        intro: "Um assistente de IA por voz em vietnamita, versátil e local, com segurança multiusuário.",
      },
      de: {
        line1: "Just A Rather Very",
        line2: "Intelligent System.",
        intro: "Ein vielseitiger, lokaler KI-Sprachassistent für Vietnamesisch mit Mehrbenutzersicherheit.",
      },
      ru: {
        line1: "Just A Rather Very",
        line2: "Intelligent System.",
        intro: "Универсальный локальный голосовой ИИ-ассистент с поддержкой вьетнамского языка и многопользовательской защитой.",
      },
      fr: {
        line1: "Just A Rather Very",
        line2: "Intelligent System.",
        intro: "Un assistant IA vocal vietnamien polyvalent, entièrement local et multi-utilisateur sécurisé.",
      },
      media: [{ label: { vi: "Giao diện", en: "Overview", ch: "概览", jp: "概要", kr: "개요", th: "ภาพรวม", es: "Vista general", pt: "Visão geral", de: "Übersicht", ru: "Обзор", fr: "Aperçu" }, src: "media/jarvis-1.webp" }],
    },
    {
      id: "puwbar",
      repo: "puwbar",
      hasRelease: true,
      name: "PuwBar",
      dockLabel: "PuwBar",
      icon: "icons/puwbar.png",
      accentLight: "#4F46E5",
      accentDark: "#818CF8",
      softLight: "rgba(79, 70, 229, 0.12)",
      softDark: "rgba(129, 140, 248, 0.16)",
      tintLight: "#F2F2FC",
      tintDark: "#0C0D18",
      vi: {
        line1: "Taskbar kính mờ nổi",
        line2: "cho Windows 11.",
        intro: "Tách thanh taskbar thành các cụm kính nổi bo góc cho ứng dụng, System Tray và Widgets. Bộ cài Windows dưới 1 MB, không cần công cụ MOD.",
      },
      en: {
        line1: "Floating frosted glass taskbar",
        line2: "for Windows 11.",
        intro: "Turns the taskbar into rounded floating glass pills for apps, the System Tray, and Widgets. Windows installer under 1 MB, no MOD tools needed.",
      },
      ch: {
        line1: "悬浮毛玻璃任务栏，",
        line2: "适用于 Windows 11。",
        intro: "把任务栏拆成一组组圆角悬浮玻璃块，分别放置应用、系统托盘和小组件。Windows 安装包不到 1 MB，无需 MOD 工具。",
      },
      jp: {
        line1: "浮かぶすりガラスのタスクバーを",
        line2: "Windows 11に。",
        intro: "タスクバーを、アプリ、システムトレイ、ウィジェットごとの角丸ガラスに分けて浮かせます。Windowsインストーラーは1 MB未満、MODツールは不要です。",
      },
      kr: {
        line1: "떠 있는 반투명 유리 작업 표시줄,",
        line2: "Windows 11용.",
        intro: "작업 표시줄을 앱, 시스템 트레이, 위젯별로 둥근 유리 조각으로 나누어 띄웁니다. Windows 설치 파일은 1 MB 미만이며 MOD 도구가 필요 없습니다.",
      },
      th: {
        line1: "แถบงานกระจกฝ้าแบบลอย",
        line2: "สำหรับ Windows 11",
        intro: "แยกแถบงานเป็นแผ่นกระจกลอยมุมโค้งสำหรับแอป ถาดระบบ และวิดเจ็ต ตัวติดตั้ง Windows เล็กกว่า 1 MB ไม่ต้องใช้เครื่องมือ MOD",
      },
      es: {
        line1: "Barra de tareas flotante",
        line2: "para Windows 11.",
        intro: "Convierte la barra de tareas en cápsulas de cristal esmerilado para apps, bandeja del sistema y widgets. Instalador menor de 1 MB, sin herramientas MOD.",
      },
      pt: {
        line1: "Barra de tarefas flutuante",
        line2: "para Windows 11.",
        intro: "Transforma a barra de tarefas em cápsulas de vidro fosco para apps, bandeja do sistema e widgets. Instalador menor que 1 MB, sem ferramentas MOD.",
      },
      de: {
        line1: "Schwebende Glas-Taskleiste",
        line2: "für Windows 11.",
        intro: "Teilt die Taskleiste in abgerundete Glas-Elemente für Apps, Infobereich und Widgets. Windows-Installer unter 1 MB, keine MOD-Tools nötig.",
      },
      ru: {
        line1: "Плавающая стеклянная панель задач",
        line2: "для Windows 11.",
        intro: "Превращает панель задач в скруглённые стеклянные блоки для приложений, трея и виджетов. Установщик меньше 1 МБ, без MOD-утилит.",
      },
      fr: {
        line1: "Barre des tâches flottante",
        line2: "pour Windows 11.",
        intro: "Transforme la barre des tâches en bulles de verre dépoli pour les apps, la zone système et les widgets. Installeur de moins de 1 Mo, sans outil MOD.",
      },
      media: [
        {
          label: { vi: "Liquid Glass", en: "Liquid Glass", ch: "Liquid Glass", jp: "Liquid Glass", kr: "Liquid Glass", th: "Liquid Glass", es: "Liquid Glass", pt: "Liquid Glass", de: "Liquid Glass", ru: "Liquid Glass", fr: "Liquid Glass" },
          src: "media/puwbar-liquid-en.webp?v=4",
          animated: true,
        },
        {
          label: { vi: "7 kiểu", en: "7 styles", ch: "7 种样式", jp: "7スタイル", kr: "7가지 스타일", th: "7 สไตล์", es: "7 estilos", pt: "7 estilos", de: "7 Stile", ru: "7 стилей", fr: "7 styles" },
          src: "media/puwbar-styles-en.webp?v=4",
          animated: true,
        },
        {
          label: { vi: "Gộp & Tách", en: "Merge & Split", ch: "合并与拆分", jp: "統合と分割", kr: "합치기/나누기", th: "รวมและแยก", es: "Unir y dividir", pt: "Unir e dividir", de: "Zusammen & teilen", ru: "Объединить/разделить", fr: "Fusionner et scinder" },
          src: "media/puwbar-layout-en.webp?v=4",
          animated: true,
        },
        {
          label: { vi: "Start Menu", en: "Start Menu", ch: "开始菜单", jp: "スタートメニュー", kr: "시작 메뉴", th: "เมนูเริ่ม", es: "Menú Inicio", pt: "Menu Iniciar", de: "Startmenü", ru: "Меню «Пуск»", fr: "Menu Démarrer" },
          src: "media/puwbar-start-en.webp?v=4",
          animated: true,
        },
        {
          label: { vi: "Tìm kiếm", en: "Search", ch: "搜索", jp: "検索", kr: "검색", th: "ค้นหา", es: "Buscar", pt: "Pesquisar", de: "Suche", ru: "Поиск", fr: "Recherche" },
          src: "media/puwbar-search-en.webp?v=4",
          animated: true,
        },
        {
          label: { vi: "Quick Settings", en: "Quick Settings", ch: "快速设置", jp: "クイック設定", kr: "빠른 설정", th: "การตั้งค่าด่วน", es: "Ajustes rápidos", pt: "Config. rápidas", de: "Schnelleinst.", ru: "Быстрые настройки", fr: "Paramètres rapides" },
          src: "media/puwbar-control-en.webp?v=4",
          animated: true,
        },
        {
          label: { vi: "Thông báo & Lịch", en: "Notifications", ch: "通知", jp: "通知", kr: "알림", th: "การแจ้งเตือน", es: "Notificaciones", pt: "Notificações", de: "Benachrichtigungen", ru: "Уведомления", fr: "Notifications" },
          src: "media/puwbar-notif-en.webp?v=4",
          animated: true,
        },
        {
          label: { vi: "Cài đặt", en: "Settings", ch: "设置", jp: "設定", kr: "설정", th: "ตั้งค่า", es: "Ajustes", pt: "Configurações", de: "Einstellungen", ru: "Настройки", fr: "Paramètres" },
          src: "media/puwbar-settings-en.webp?v=5",
          animated: true,
        },
      ],
    },
    {
      id: "puwpet",
      repo: "puwpet",
      hasRelease: true,
      name: "puwpet",
      dockLabel: "puwpet",
      icon: "icons/puwpet.png",
      accentLight: "#B4501C",
      accentDark: "#FDA172",
      softLight: "rgba(180, 80, 28, 0.12)",
      softDark: "rgba(253, 161, 114, 0.15)",
      tintLight: "#FBF4ED",
      tintDark: "#140E0A",
      vi: {
        line1: "Thú cưng 3D chạy theo chuột",
        line2: "trên Windows.",
        intro: "Chọn một trong bốn chú mèo và hai chú chó, vẽ bằng puw3D-engine tự phát triển, không dùng engine bên ngoài. Bé biết chạy, lăn tròn, vồ chuột, gõ phím theo bạn, cho vuốt ve nằm ngửa xoa bụng, tự nhìn quanh, liếm tay hay gãi ngứa rồi ngủ. Tự ẩn khi bạn chơi game hay xem phim toàn màn hình.",
      },
      en: {
        line1: "A small 3D pet that follows",
        line2: "your mouse.",
        intro: "Pick one of four cats and two dogs, drawn by our own puw3D-engine with no outside engine. It runs, rolls, pounces, types along, lets you pet its belly, looks around, licks a paw or scratches, then naps. It hides by itself while a game or video is in full screen.",
      },
      ch: {
        line1: "跟着鼠标跑的 3D 小宠物，",
        line2: "就在 Windows 上。",
        intro: "四只猫、两只狗任选一只，由自主开发的 puw3D-engine 绘制，不依赖其他引擎。会跑、会打滚、会扑鼠标、会跟着打字，也能摸肚皮、四处张望、舔爪子或挠痒再睡着。全屏玩游戏或看视频时会自动隐藏。",
      },
      jp: {
        line1: "マウスを追いかける",
        line2: "小さな 3D ペット。",
        intro: "猫4匹と犬2匹から選べるデスクトップペットです。独自の puw3D-engine で描画し、外部エンジンは使いません。走って、転がって、飛びついて、一緒にキーボードを打ち、なでるとおなかを見せ、あたりを見回して前足をなめたり体をかいたりして眠ります。ゲームや動画の全画面表示中は自動で隠れます。",
      },
      kr: {
        line1: "마우스를 따라다니는",
        line2: "작은 3D 반려동물.",
        intro: "고양이 네 마리와 강아지 두 마리 중 하나를 고르세요. 자체 개발한 puw3D-engine으로 그리며 외부 엔진을 쓰지 않습니다. 달리고, 구르고, 덮치고, 함께 키보드를 치고, 쓰다듬으면 배를 보여주고, 주위를 둘러보다 발을 핥거나 몸을 긁고 잠듭니다. 게임이나 동영상을 전체 화면으로 볼 때는 자동으로 숨습니다.",
      },
      th: {
        line1: "สัตว์เลี้ยง 3D ตัวเล็กที่วิ่งตามเมาส์",
        line2: "บน Windows",
        intro: "เลือกได้จากแมวสี่ตัวและหมาสองตัว วาดด้วย puw3D-engine ที่พัฒนาเอง ไม่ใช้เอนจินอื่น วิ่ง กลิ้ง กระโจน พิมพ์ตาม ลูบแล้วนอนหงายให้เกาพุง มองไปรอบ ๆ เลียเท้าหรือเกาตัวแล้วหลับ ซ่อนตัวเองเมื่อเล่นเกมหรือดูวิดีโอเต็มจอ",
      },
      es: {
        line1: "Una mascota 3D que sigue",
        line2: "tu ratón.",
        intro: "Elige entre cuatro gatos y dos perros, dibujados con nuestro propio puw3D-engine sin motores externos. Corre, rueda, salta, escribe contigo, se deja acariciar la barriga, mira alrededor y duerme. Se oculta sola en pantalla completa.",
      },
      pt: {
        line1: "Um pet 3D que segue",
        line2: "seu mouse.",
        intro: "Escolha entre quatro gatos e dois cachorros, renderizados pelo nosso puw3D-engine sem engines externas. Corre, rola, pula, digita junto, deixa fazer carinho na barriga, olha ao redor e dorme. Esconde-se sozinho em tela cheia.",
      },
      de: {
        line1: "Ein 3D-Haustier, das",
        line2: "deiner Maus folgt.",
        intro: "Wähle aus vier Katzen und zwei Hunden, gerendert mit unserer eigenen puw3D-engine ohne fremde Engine. Es rennt, rollt, springt, tippt mit, lässt sich den Bauch kraulen und schläft ein. Blendet sich im Vollbild automatisch aus.",
      },
      ru: {
        line1: "Небольшой 3D-питомец,",
        line2: "бегающий за курсором.",
        intro: "Выберите одну из четырёх кошек или двух собак на нашем движке puw3D-engine без сторонних движков. Бегает, катается, прыгает, печатает с вами, даёт гладить живот и засыпает. Сам прячется в полноэкранных играх и видео.",
      },
      fr: {
        line1: "Un petit compagnon 3D",
        line2: "qui suit votre souris.",
        intro: "Choisissez parmi quatre chats et deux chiens, rendus par notre puw3D-engine sans moteur externe. Il court, roule, bondit, tape avec vous, se laisse caresser le ventre et s’endort. Il se cache tout seul en plein écran.",
      },
      media: [
        {
          label: { vi: "Theo chuột", en: "Follow", ch: "跟随鼠标", jp: "追いかける", kr: "따라다니기", th: "วิ่งตามเมาส์", es: "Seguir", pt: "Seguir", de: "Folgen", ru: "За курсором", fr: "Suivre" },
          src: "media/puwpet-chase-en.webp?v=3",
          animated: true,
        },
        {
          label: { vi: "Vuốt ve", en: "Petting", ch: "抚摸", jp: "なでなで", kr: "쓰다듬기", th: "ลูบตัว", es: "Acariciar", pt: "Carinho", de: "Streicheln", ru: "Ласка", fr: "Caresse" },
          src: "media/puwpet-cuddle-en.webp",
          animated: true,
        },
        {
          label: { vi: "Lúc nghỉ", en: "Idle", ch: "休息时", jp: "ひと休み", kr: "쉴 때", th: "ตอนพัก", es: "Descanso", pt: "Descanso", de: "Ruhe", ru: "Отдых", fr: "Repos" },
          src: "media/puwpet-rest-en.webp",
          animated: true,
        },
        {
          label: { vi: "Gõ phím", en: "Typing", ch: "打字", jp: "タイピング", kr: "타자", th: "พิมพ์ตาม", es: "Escribir", pt: "Digitar", de: "Tippen", ru: "Печать", fr: "Frappe" },
          src: "media/puwpet-typing-en.webp?v=3",
          animated: true,
        },
        {
          label: { vi: "Trò nghịch", en: "Tricks", ch: "小把戏", jp: "しぐさ", kr: "재롱", th: "ลูกเล่น", es: "Trucos", pt: "Truques", de: "Tricks", ru: "Трюки", fr: "Tours" },
          src: "media/puwpet-tricks-en.webp?v=3",
          animated: true,
        },
        {
          label: { vi: "Sáu thú cưng", en: "Six pets", ch: "六只宠物", jp: "6匹のペット", kr: "여섯 반려동물", th: "สัตว์เลี้ยงหกตัว", es: "Seis mascotas", pt: "Seis pets", de: "Sechs Tiere", ru: "Шесть питомцев", fr: "Six animaux" },
          src: "media/puwpet-pets-en.webp?v=3",
        },
        {
          label: { vi: "Cài đặt", en: "Settings", ch: "设置", jp: "設定", kr: "설정", th: "ตั้งค่า", es: "Ajustes", pt: "Configurações", de: "Einstellungen", ru: "Настройки", fr: "Paramètres" },
          src: "media/puwpet-settings-en.webp?v=4",
        },
      ],
    },
    {
      id: "puwdesk",
      repo: "puwdesk",
      hasRelease: true,
      name: "puwdesk",
      dockLabel: "puwdesk",
      icon: "icons/puwdesk.png",
      accentLight: "#0E7490",
      accentDark: "#22D3EE",
      softLight: "rgba(14, 116, 144, 0.12)",
      softDark: "rgba(34, 211, 238, 0.15)",
      tintLight: "#ECF7FA",
      tintDark: "#091216",
      vi: {
        line1: "Hình nền động cho Windows,",
        line2: "khu vườn nổi trên mây.",
        intro: "Dùng theme Floating Garden, hoặc lấy video và ảnh của bạn làm hình nền. Theme sử dụng puw3D-engine tự phát triển. Viết bằng Rust, tự tạm dừng khi bạn chơi game hay mở cửa sổ toàn màn hình.",
      },
      en: {
        line1: "Live wallpapers for Windows,",
        line2: "garden above the clouds.",
        intro: "Use the Floating Garden theme, or set your own videos and pictures as the wallpaper. The theme is powered by our own puw3D-engine. Written in Rust. It pauses by itself while you play a game or use a fullscreen window.",
      },
      ch: {
        line1: "Windows 动态壁纸，",
        line2: "云端之上的花园。",
        intro: "使用“空中花园”主题，或把自己的视频和图片设为壁纸。主题由自主开发的 puw3D-engine 驱动。使用 Rust 编写，玩游戏或打开全屏窗口时会自动暂停。",
      },
      jp: {
        line1: "Windowsのライブ壁紙、",
        line2: "雲の上に浮かぶ庭。",
        intro: "「空中庭園」テーマのほか、自分の動画や画像も壁紙にできます。テーマは独自開発の puw3D-engine で動きます。Rust製で、ゲーム中や全画面表示中は自動で一時停止します。",
      },
      kr: {
        line1: "Windows용 라이브 배경 화면,",
        line2: "구름 위의 정원.",
        intro: "‘하늘 정원’ 테마를 쓰거나 내 동영상과 사진을 배경 화면으로 설정하세요. 테마는 자체 개발한 puw3D-engine을 사용합니다. Rust로 작성했으며 게임을 하거나 전체 화면 창을 쓰는 동안 자동으로 멈춥니다.",
      },
      th: {
        line1: "วอลเปเปอร์เคลื่อนไหวสำหรับ Windows",
        line2: "สวนลอยเหนือเมฆ",
        intro: "ใช้ธีมสวนลอยฟ้า หรือตั้งวิดีโอและรูปภาพของคุณเป็นวอลเปเปอร์ ตัวธีมใช้ puw3D-engine ที่พัฒนาขึ้นเอง เขียนด้วย Rust และหยุดชั่วคราวเองเมื่อคุณเล่นเกมหรือเปิดหน้าต่างเต็มจอ",
      },
      es: {
        line1: "Fondos animados para Windows,",
        line2: "jardín sobre las nubes.",
        intro: "Usa el tema Jardín flotante o pon tus propios videos y fotos como fondo. El tema usa nuestro puw3D-engine. Escrito en Rust, se pausa solo al jugar o usar pantalla completa.",
      },
      pt: {
        line1: "Papéis de parede ao vivo,",
        line2: "jardim acima das nuvens.",
        intro: "Use o tema Jardim Flutuante ou defina seus vídeos e fotos como papel de parede. O tema usa nosso puw3D-engine. Escrito em Rust, pausa sozinho em jogos ou tela cheia.",
      },
      de: {
        line1: "Live-Hintergründe für Windows,",
        line2: "Garten über den Wolken.",
        intro: "Nutze das Thema Schwebender Garten oder eigene Videos und Bilder als Hintergrund. Das Thema läuft auf unserer puw3D-engine. In Rust geschrieben, pausiert bei Spielen automatisch.",
      },
      ru: {
        line1: "Живые обои для Windows,",
        line2: "сад над облаками.",
        intro: "Используйте тему «Парящий сад» или свои видео и фото. Тема работает на нашем puw3D-engine. Написано на Rust, сама ставится на паузу во время игр и в полноэкранном режиме.",
      },
      fr: {
        line1: "Fonds d’écran animés,",
        line2: "jardin au-dessus des nuages.",
        intro: "Utilisez le thème Jardin flottant ou vos propres vidéos et images. Le thème tourne sur notre puw3D-engine. Écrit en Rust, il se met en pause tout seul en jeu ou en plein écran.",
      },
      media: [
        {
          label: { vi: "Ngày, đêm, mưa, bão", en: "Day, night, rain, storm", ch: "昼夜、雨、暴风雨", jp: "昼、夜、雨、嵐", kr: "낮, 밤, 비, 폭풍", th: "กลางวัน กลางคืน ฝน พายุ", es: "Día, noche, lluvia", pt: "Dia, noite, chuva", de: "Tag, Nacht, Regen", ru: "День, ночь, дождь", fr: "Jour, nuit, pluie" },
          src: "media/puwdesk-garden-en.webp",
          animated: true,
        },
        {
          label: { vi: "Câu cá", en: "Fishing Island", ch: "垂钓小岛", jp: "釣りの島", kr: "낚시 섬", th: "เกาะตกปลา", es: "Isla de pesca", pt: "Ilha de pesca", de: "Angelinsel", ru: "Остров рыбалки", fr: "Île de pêche" },
          src: "media/puwdesk-fishing-en.webp",
          animated: true,
        },
        {
          label: { vi: "Video", en: "Video", ch: "视频", jp: "動画", kr: "동영상", th: "วิดีโอ", es: "Video", pt: "Vídeo", de: "Video", ru: "Видео", fr: "Vidéo" },
          src: "media/puwdesk-video-en.webp",
        },
        {
          label: { vi: "Hình nền", en: "Pictures", ch: "图片", jp: "画像", kr: "사진", th: "รูปภาพ", es: "Imágenes", pt: "Imagens", de: "Bilder", ru: "Изображения", fr: "Images" },
          src: "media/puwdesk-pictures-en.webp?v=2",
        },
        {
          label: { vi: "Theme", en: "Theme", ch: "主题", jp: "テーマ", kr: "테마", th: "ธีม", es: "Tema", pt: "Tema", de: "Design", ru: "Тема", fr: "Thème" },
          src: "media/puwdesk-theme-en.webp?v=2",
        },
        {
          label: { vi: "Chung", en: "General", ch: "常规", jp: "全般", kr: "일반", th: "ทั่วไป", es: "General", pt: "Geral", de: "Allgemein", ru: "Общие", fr: "Général" },
          src: "media/puwdesk-general-en.webp?v=2",
        },
      ],
    },
    {
      id: "lenovo-toolkit",
      repo: "lenovo-toolkit",
      hasRelease: true,
      name: "Lenovo Toolkit",
      dockLabel: "Lenovo Toolkit",
      icon: "icons/lenovo-toolkit.png",
      accentLight: "#0F766E",
      accentDark: "#2DD4BF",
      softLight: "rgba(15, 118, 110, 0.12)",
      softDark: "rgba(45, 212, 191, 0.15)",
      tintLight: "#ECF7F6",
      tintDark: "#091212",
      vi: {
        line1: "Ứng dụng nhỏ cho laptop",
        line2: "Lenovo trên Windows.",
        intro: "Chế độ nguồn, quạt và cảm biến, pin, đèn và phím Fn trong một cửa sổ nhẹ nằm ở khay hệ thống. Bản port Rust của LenovoLegionToolkit, bộ cài khoảng 6,4 MB, không cần .NET.",
      },
      en: {
        line1: "A small Windows app for",
        line2: "Lenovo laptops.",
        intro: "Power modes, fans and sensors, battery, lights and Fn keys in one light window that lives in the tray. A Rust port of LenovoLegionToolkit with a Slint interface, about 6.4 MB installer, no .NET.",
      },
      ch: {
        line1: "联想笔记本的",
        line2: "Windows 小工具。",
        intro: "电源模式、风扇与传感器、电池、灯光和 Fn 键，集中在一个常驻系统托盘的轻量窗口里。它是 LenovoLegionToolkit 的 Rust 移植版，安装包约 6.4 MB，无需 .NET。",
      },
      jp: {
        line1: "Lenovoノートのための",
        line2: "小さなWindowsアプリ。",
        intro: "電源モード、ファンとセンサー、バッテリー、ライト、Fnキーを、システムトレイに常駐する軽いウィンドウにまとめました。LenovoLegionToolkitのRust移植版で、インストーラーは約6.4 MB、.NETは不要です。",
      },
      kr: {
        line1: "Lenovo 노트북을 위한",
        line2: "작은 Windows 앱.",
        intro: "전원 모드, 팬과 센서, 배터리, 조명, Fn 키를 시스템 트레이에 상주하는 가벼운 창 하나에 담았습니다. LenovoLegionToolkit의 Rust 포팅 버전이며 설치 파일은 약 6.4 MB, .NET이 필요 없습니다.",
      },
      th: {
        line1: "แอป Windows ขนาดเล็ก",
        line2: "สำหรับแล็ปท็อป Lenovo",
        intro: "โหมดพลังงาน พัดลมและเซ็นเซอร์ แบตเตอรี่ ไฟ และปุ่ม Fn ในหน้าต่างเบา ๆ ที่อยู่ในถาดระบบ เป็นเวอร์ชัน Rust ของ LenovoLegionToolkit ตัวติดตั้งราว 6.4 MB ไม่ต้องใช้ .NET",
      },
      es: {
        line1: "Una app ligera de Windows",
        line2: "para portátiles Lenovo.",
        intro: "Modos de energía, ventiladores, sensores, batería, luces y teclas Fn en una ventana ligera en la bandeja. Port en Rust de LenovoLegionToolkit, ~6,4 MB, sin .NET.",
      },
      pt: {
        line1: "Um app leve para Windows",
        line2: "em notebooks Lenovo.",
        intro: "Modos de energia, ventoinhas, sensores, bateria, luzes e teclas Fn em uma janela leve na bandeja. Port em Rust do LenovoLegionToolkit, ~6,4 MB, sem .NET.",
      },
      de: {
        line1: "Eine kleine Windows-App",
        line2: "für Lenovo-Laptops.",
        intro: "Energiemodi, Lüfter, Sensoren, Akku, Beleuchtung und Fn-Tasten in einem leichten Fenster im Infobereich. Rust-Port von LenovoLegionToolkit, ~6,4 MB, ohne .NET.",
      },
      ru: {
        line1: "Лёгкое приложение для",
        line2: "ноутбуков Lenovo.",
        intro: "Режимы питания, вентиляторы, датчики, батарея, подсветка и клавиши Fn в одном окне в трее. Порт LenovoLegionToolkit на Rust, ~6,4 МБ, без .NET.",
      },
      fr: {
        line1: "Une petite app Windows",
        line2: "pour PC portables Lenovo.",
        intro: "Modes d’alimentation, ventilateurs, capteurs, batterie, lumières et touches Fn dans une fenêtre légère. Portage Rust de LenovoLegionToolkit, ~6,4 Mo, sans .NET.",
      },
      media: [
        {
          label: { vi: "Nguồn & GPU", en: "Power & GPU", ch: "电源与 GPU", jp: "電源とGPU", kr: "전원과 GPU", th: "พลังงานและ GPU", es: "Energía y GPU", pt: "Energia e GPU", de: "Energie & GPU", ru: "Питание и GPU", fr: "Énergie et GPU" },
          src: "media/lenovo-power-en.webp?v=3",
        },
        {
          label: { vi: "Pin", en: "Battery", ch: "电池", jp: "バッテリー", kr: "배터리", th: "แบตเตอรี่", es: "Batería", pt: "Bateria", de: "Akku", ru: "Батарея", fr: "Batterie" },
          src: "media/lenovo-battery-en.webp?v=3",
        },
        {
          label: { vi: "Thiết bị", en: "Device", ch: "设备", jp: "デバイス", kr: "장치", th: "อุปกรณ์", es: "Dispositivo", pt: "Dispositivo", de: "Gerät", ru: "Устройство", fr: "Appareil" },
          src: "media/lenovo-device-en.webp?v=4",
        },
        {
          label: { vi: "Cài đặt", en: "Settings", ch: "设置", jp: "設定", kr: "설정", th: "ตั้งค่า", es: "Ajustes", pt: "Configurações", de: "Einstellungen", ru: "Настройки", fr: "Paramètres" },
          src: "media/lenovo-settings-en.webp?v=4",
        },
      ],
    },
    {
      id: "puwvga",
      repo: "puwvga",
      hasRelease: true,
      name: "puwvga",
      dockLabel: "puwvga",
      icon: "icons/puwvga.png",
      accentLight: "#B45309",
      accentDark: "#FBBF24",
      softLight: "rgba(180, 83, 9, 0.12)",
      softDark: "rgba(251, 191, 36, 0.15)",
      tintLight: "#FBF5E9",
      tintDark: "#141009",
      vi: {
        line1: "Một bảng điều khiển cho cả",
        line2: "Intel, NVIDIA và AMD.",
        intro: "Màu sắc, độ phân giải, scaling, Display Mode (MUX) và thiết lập 3D của từng hãng, gom vào một cửa sổ. Viết bằng Rust, bộ cài ~2,3 MB, không WebView, không chạy nền.",
      },
      en: {
        line1: "One control panel for",
        line2: "Intel, NVIDIA and AMD.",
        intro: "Color, resolution, scaling, Display Mode (MUX) and each vendor's 3D settings, in a single window. Written in Rust, ~2.3 MB installer, no WebView, nothing left running in the background.",
      },
      ch: {
        line1: "一个控制面板，管理",
        line2: "Intel、NVIDIA 和 AMD。",
        intro: "色彩、分辨率、缩放、显示模式 (MUX) 以及各厂商的 3D 设置，集中在一个窗口里。使用 Rust 编写，安装包约 2.3 MB，不用 WebView，也不在后台运行。",
      },
      jp: {
        line1: "Intel、NVIDIA、AMDを",
        line2: "ひとつのパネルで。",
        intro: "色、解像度、スケーリング、ディスプレイモード（MUX）、各社の3D設定をひとつのウィンドウにまとめました。Rust製でインストーラーは約2.3 MB。WebViewは使わず、バックグラウンドにも常駐しません。",
      },
      kr: {
        line1: "Intel, NVIDIA, AMD를",
        line2: "하나의 제어판으로.",
        intro: "색상, 해상도, 배율, 디스플레이 모드(MUX), 제조사별 3D 설정을 한 창에 모았습니다. Rust로 작성했고 설치 파일은 약 2.3 MB입니다. WebView를 쓰지 않으며 백그라운드에서 실행되지 않습니다.",
      },
      th: {
        line1: "แผงควบคุมเดียวสำหรับ",
        line2: "Intel, NVIDIA และ AMD",
        intro: "สี ความละเอียด การปรับขนาด โหมดจอแสดงผล (MUX) และการตั้งค่า 3D ของแต่ละค่าย รวมอยู่ในหน้าต่างเดียว เขียนด้วย Rust ตัวติดตั้งราว 2.3 MB ไม่ใช้ WebView และไม่ทำงานเบื้องหลัง",
      },
      es: {
        line1: "Un panel de control para",
        line2: "Intel, NVIDIA y AMD.",
        intro: "Color, resolución, escala, modo de pantalla (MUX) y ajustes 3D de cada fabricante en una sola ventana. Escrito en Rust, ~2,3 MB, sin WebView ni procesos en segundo plano.",
      },
      pt: {
        line1: "Um painel de controle para",
        line2: "Intel, NVIDIA e AMD.",
        intro: "Cor, resolução, escala, modo de exibição (MUX) e ajustes 3D de cada fabricante em uma janela. Escrito em Rust, ~2,3 MB, sem WebView nem execução em segundo plano.",
      },
      de: {
        line1: "Ein Bedienfeld für",
        line2: "Intel, NVIDIA und AMD.",
        intro: "Farbe, Auflösung, Skalierung, Anzeigemodus (MUX) und 3D-Einstellungen jedes Herstellers in einem Fenster. In Rust, ~2,3 MB, ohne WebView und ohne Hintergrunddienst.",
      },
      ru: {
        line1: "Одна панель управления для",
        line2: "Intel, NVIDIA и AMD.",
        intro: "Цвет, разрешение, масштаб, режим дисплея (MUX) и 3D-настройки каждого производителя в одном окне. На Rust, ~2,3 МБ, без WebView и фоновой работы.",
      },
      fr: {
        line1: "Un panneau de contrôle pour",
        line2: "Intel, NVIDIA et AMD.",
        intro: "Couleur, résolution, mise à l’échelle, mode d’affichage (MUX) et réglages 3D de chaque marque en une fenêtre. Écrit en Rust, ~2,3 Mo, sans WebView ni arrière-plan.",
      },
      media: [
        {
          label: { vi: "Tổng quan", en: "Dashboard", ch: "仪表板", jp: "ダッシュボード", kr: "대시보드", th: "แดชบอร์ด", es: "Panel", pt: "Painel", de: "Übersicht", ru: "Обзор", fr: "Tableau" },
          src: "media/puwvga-overview-en.webp?v=4",
        },
        {
          label: { vi: "Màu & Độ sáng", en: "Color & Brightness", ch: "色彩与亮度", jp: "色と明るさ", kr: "색상과 밝기", th: "สีและความสว่าง", es: "Color y brillo", pt: "Cor e brilho", de: "Farbe & Helligkeit", ru: "Цвет и яркость", fr: "Couleur et luminosité" },
          src: "media/puwvga-color-en.webp?v=4",
        },
        {
          label: { vi: "Màn hình & MUX", en: "Display & MUX", ch: "显示与 MUX", jp: "ディスプレイとMUX", kr: "디스플레이와 MUX", th: "จอภาพและ MUX", es: "Pantalla y MUX", pt: "Tela e MUX", de: "Anzeige & MUX", ru: "Дисплей и MUX", fr: "Écran et MUX" },
          src: "media/puwvga-display-en.webp?v=4",
        },
        {
          label: { vi: "3D & Video", en: "3D & Video", ch: "3D 与视频", jp: "3Dとビデオ", kr: "3D와 비디오", th: "3D และวิดีโอ", es: "3D y video", pt: "3D e vídeo", de: "3D & Video", ru: "3D и видео", fr: "3D et vidéo" },
          src: "media/puwvga-3d-en.webp?v=4",
        },
        {
          label: { vi: "Cài đặt", en: "Settings", ch: "设置", jp: "設定", kr: "설정", th: "ตั้งค่า", es: "Ajustes", pt: "Configurações", de: "Einstellungen", ru: "Настройки", fr: "Paramètres" },
          src: "media/puwvga-settings-en.webp?v=5",
        },
      ],
    },
    {
      id: "puw-player",
      repo: "puw-player",
      hasRelease: true,
      name: "Puw Player",
      dockLabel: "Puw Player",
      icon: "icons/puw-player.png",
      accentLight: "#E11D48",
      accentDark: "#FB7185",
      softLight: "rgba(225, 29, 72, 0.12)",
      softDark: "rgba(251, 113, 133, 0.16)",
      tintLight: "#FCF0F3",
      tintDark: "#150B0E",
      vi: {
        line1: "Trình nghe nhạc offline",
        line2: "cho Windows.",
        intro: "Puw Player phát nhạc có sẵn trên máy bạn. Không stream, không tài khoản, không thuê bao. Kết nối mạng duy nhất là tra lời bài hát (LRCLIB, mặc định tắt).",
      },
      en: {
        line1: "An offline music player",
        line2: "for Windows.",
        intro: "Puw Player plays music that is already on your computer. No streaming, no account, no subscription. The only network use is looking up lyrics (LRCLIB, off by default).",
      },
      ch: {
        line1: "离线音乐播放器，",
        line2: "适用于 Windows。",
        intro: "Puw Player 播放你电脑里已有的音乐。没有流媒体，没有账号，也没有订阅。唯一会联网的功能是查找歌词（LRCLIB，默认关闭）。",
      },
      jp: {
        line1: "オフライン音楽プレーヤーを",
        line2: "Windowsに。",
        intro: "Puw Playerは、パソコンにある音楽を再生します。ストリーミングもアカウントもサブスクリプションもありません。通信するのは歌詞検索（LRCLIB、初期設定はオフ）だけです。",
      },
      kr: {
        line1: "오프라인 음악 플레이어,",
        line2: "Windows용.",
        intro: "Puw Player는 컴퓨터에 있는 음악을 재생합니다. 스트리밍도, 계정도, 구독도 없습니다. 네트워크는 가사 검색(LRCLIB, 기본값 꺼짐)에만 사용합니다.",
      },
      th: {
        line1: "เครื่องเล่นเพลงออฟไลน์",
        line2: "สำหรับ Windows",
        intro: "Puw Player เล่นเพลงที่มีอยู่ในเครื่องของคุณ ไม่มีสตรีมมิง ไม่ต้องมีบัญชี ไม่ต้องสมัครสมาชิก ใช้อินเทอร์เน็ตเฉพาะตอนค้นหาเนื้อเพลง (LRCLIB ปิดไว้เป็นค่าเริ่มต้น)",
      },
      es: {
        line1: "Un reproductor sin conexión",
        line2: "para Windows.",
        intro: "Puw Player reproduce la música que ya está en tu equipo. Sin streaming, sin cuenta ni suscripción. Solo usa la red para buscar letras (LRCLIB, desactivado por defecto).",
      },
      pt: {
        line1: "Um player de música offline",
        line2: "para Windows.",
        intro: "O Puw Player toca as músicas que já estão no seu PC. Sem streaming, sem conta e sem assinatura. O único uso de rede é buscar letras (LRCLIB, desativado por padrão).",
      },
      de: {
        line1: "Ein Offline-Musikplayer",
        line2: "für Windows.",
        intro: "Puw Player spielt Musik ab, die bereits auf deinem PC liegt. Kein Streaming, kein Konto, kein Abo. Netzwerk nur für Liedtexte (LRCLIB, standardmäßig aus).",
      },
      ru: {
        line1: "Офлайн-музыкальный плеер",
        line2: "для Windows.",
        intro: "Puw Player играет музыку, которая уже есть на вашем ПК. Без стриминга, аккаунтов и подписок. Сеть нужна только для поиска текстов (LRCLIB, выключен по умолчанию).",
      },
      fr: {
        line1: "Un lecteur de musique hors ligne",
        line2: "pour Windows.",
        intro: "Puw Player lit la musique déjà présente sur votre ordinateur. Sans streaming, sans compte ni abonnement. Seule la recherche de paroles utilise le réseau (LRCLIB, désactivée par défaut).",
      },
      media: [
        {
          label: { vi: "Bài hát", en: "Songs", ch: "歌曲", jp: "曲", kr: "노래", th: "เพลง", es: "Canciones", pt: "Músicas", de: "Titel", ru: "Песни", fr: "Titres" },
          src: "media/player-songs-en.webp?v=5",
        },
        {
          label: { vi: "Playlist", en: "Playlist", ch: "播放列表", jp: "プレイリスト", kr: "재생목록", th: "เพลย์ลิสต์", es: "Lista", pt: "Playlist", de: "Playlist", ru: "Плейлист", fr: "Playlist" },
          src: "media/player-playlist-en.webp?v=5",
        },
        {
          label: { vi: "Lời bài hát", en: "Lyrics", ch: "歌词", jp: "歌詞", kr: "가사", th: "เนื้อเพลง", es: "Letras", pt: "Letras", de: "Liedtexte", ru: "Тексты", fr: "Paroles" },
          src: "media/player-lyrics-en.webp?v=5",
        },
        {
          label: { vi: "Cài đặt", en: "Settings", ch: "设置", jp: "設定", kr: "설정", th: "ตั้งค่า", es: "Ajustes", pt: "Configurações", de: "Einstellungen", ru: "Настройки", fr: "Paramètres" },
          src: "media/player-settings-en.webp?v=5",
        },
      ],
    },
  ];

  const APPS = ALL_APPS.filter((app) => !app.hidden);

  const dom = {
    root: document.documentElement,
    homeLink: document.getElementById("home-link"),
    contactBtn: document.getElementById("contact-btn"),
    contactLabel: document.getElementById("contact-label"),
    langBtn: document.getElementById("lang-btn"),
    langName: document.getElementById("lang-name"),
    langMenu: document.getElementById("lang-menu"),
    themeToggle: document.getElementById("theme-toggle"),
    homeHero: document.getElementById("home-hero"),
    homeSilk: document.getElementById("home-silk"),
    homeEyebrow: document.getElementById("home-eyebrow"),
    homeLine1: document.getElementById("home-line1"),
    homeLine2: document.getElementById("home-line2"),
    homeSub1: document.getElementById("home-sub1"),
    homeSub2: document.getElementById("home-sub2"),
    homeStats: document.getElementById("home-stats"),
    homeStatStars: document.getElementById("home-stat-stars"),
    homeStatStarsLabel: document.getElementById("home-stat-stars-label"),
    homeStatForks: document.getElementById("home-stat-forks"),
    homeStatForksLabel: document.getElementById("home-stat-forks-label"),
    homeStatDownloads: document.getElementById("home-stat-downloads"),
    homeStatDownloadsLabel: document.getElementById("home-stat-downloads-label"),
    homeThanks: document.getElementById("home-thanks"),
    heroSplit: document.getElementById("hero-split"),
    heroCopy: document.getElementById("hero-copy"),
    headlineLine1: document.getElementById("headline-line1"),
    headlineLine2: document.getElementById("headline-line2"),
    heroIntro: document.getElementById("hero-intro"),
    btnDownload: document.getElementById("btn-download"),
    btnDownloadIcon: document.getElementById("btn-download-icon"),
    btnDownloadLabel: document.getElementById("btn-download-label"),
    btnGithub: document.getElementById("btn-github"),
    btnGithubLabel: document.getElementById("btn-github-label"),
    statStars: document.getElementById("stat-stars"),
    statStarsLabel: document.getElementById("stat-stars-label"),
    statForks: document.getElementById("stat-forks"),
    statForksLabel: document.getElementById("stat-forks-label"),
    statDownloadsWrap: document.getElementById("stat-downloads-wrap"),
    statDownloads: document.getElementById("stat-downloads"),
    statDownloadsLabel: document.getElementById("stat-downloads-label"),
    bannerFrame: document.getElementById("banner-frame"),
    bannerMedia: document.getElementById("banner-media"),
    bannerVideo: document.getElementById("banner-video"),
    bannerCanvas: document.getElementById("banner-canvas"),
    bannerTabs: document.getElementById("banner-tabs"),
    appDock: document.getElementById("app-dock"),
    footerCopy: document.getElementById("footer-copy"),
  };

  let activeIndex = 0;
  let activeMediaIndex = 0;
  let dockPill = null;
  const bannerThumb = document.createElement("span");
  bannerThumb.className = "banner-thumb";
  bannerThumb.setAttribute("aria-hidden", "true");
  let currentLang = detectLang();
  let currentTheme = safeGetStorage("site_theme") === "light" ? "light" : "dark";

  function safeGetStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  // Chọn theo múi giờ của máy, không khớp thì tiếng Anh. Khách tự chọn thì giữ lựa chọn đó.
  function detectLang() {
    const chosen = safeGetStorage("lang_choice");
    if (Object.hasOwn(LANGS, chosen)) return chosen;
    // Bản cũ tự lưu "vi" cho mọi khách, chỉ "en" là do khách bấm.
    if (safeGetStorage("site_lang") === "en") return "en";

    // So theo tên múi giờ vì UTC+7 dùng chung nhiều nước.
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const lang = Object.keys(LANGS).find((key) => LANGS[key].zones.includes(zone)) || "en";
    if (lang !== "th") return lang;

    // Windows gộp Bangkok và Hà Nội một múi giờ, máy ở Việt Nam đặt vùng khác vẫn báo Bangkok.
    const speaks = (code) => navigator.languages.some((tag) => tag.toLowerCase().startsWith(code));
    if (speaks("vi")) return "vi";
    return speaks("th") || !navigator.userAgent.includes("Windows") ? "th" : "en";
  }

  function chooseLang(lang) {
    safeSetStorage("lang_choice", lang);
    applyLang(lang);
  }

  function safeSetStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Ignore storage errors
    }
  }

  function formatCount(num) {
    if (!Number.isFinite(num) || num < 0) return "—";
    return num.toLocaleString("en-US");
  }

  function applyPalette(app) {
    const isLight = currentTheme === "light";
    dom.root.style.setProperty("--accent", isLight ? app.accentLight : app.accentDark);
    dom.root.style.setProperty("--accent-soft", isLight ? app.softLight : app.softDark);
    dom.root.style.setProperty("--page-tint", isLight ? app.tintLight : app.tintDark);
  }

  function applyTheme(theme) {
    currentTheme = theme;
    dom.root.dataset.theme = theme;
    applyPalette(APPS[activeIndex]);
    safeSetStorage("site_theme", theme);
  }

  // Mã hóa để địa chỉ không nằm dạng chữ thường trong mã nguồn (chống bot gom email).
  const CONTACT = "a2ltamlob29uMjAwMEBnbWFpbC5jb20=";
  let contactTimer = 0;
  async function openContact() {
    const email = atob(CONTACT);
    window.location.href = `mailto:${email}`;
    // Máy tính có thể chưa cài ứng dụng email, nên chép luôn địa chỉ.
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      return;
    }
    dom.contactLabel.textContent = UI_TEXT[currentLang].contactCopied;
    clearTimeout(contactTimer);
    contactTimer = setTimeout(() => {
      dom.contactLabel.textContent = UI_TEXT[currentLang].contactLabel;
    }, 2000);
  }

  function applyLang(lang, scrollDock = false) {
    currentLang = lang;
    dom.root.lang = LANGS[lang].tag;
    dom.langName.textContent = LANGS[lang].name;
    dom.langBtn.setAttribute("aria-label", `${UI_TEXT[lang].langLabel}: ${LANGS[lang].name}`);
    dom.langMenu.setAttribute("aria-label", UI_TEXT[lang].langLabel);
    langItems().forEach((item) => {
      item.setAttribute("aria-checked", String(item.dataset.lang === lang));
    });
    dom.themeToggle.setAttribute("aria-label", UI_TEXT[lang].themeLabel);
    dom.contactLabel.textContent = UI_TEXT[lang].contactLabel;
    dom.contactBtn.setAttribute("aria-label", UI_TEXT[lang].contactLabel);
    renderApp(null, scrollDock);
  }

  const langItems = () => [...dom.langMenu.children];

  function renderLangMenu() {
    Object.entries(LANGS).forEach(([key, { name, tag }]) => {
      const item = document.createElement("button");
      item.type = "button";
      item.className = "lang-item";
      item.dataset.lang = key;
      item.lang = tag;
      item.tabIndex = -1;
      item.setAttribute("role", "menuitemradio");
      item.innerHTML = `<span>${name}</span>${CHECK_SVG}`;
      item.addEventListener("click", () => {
        chooseLang(key);
        closeLangMenu(true);
      });
      dom.langMenu.appendChild(item);
    });
  }

  function setupLangScroll() {
    const menu = dom.langMenu;
    const track = document.querySelector(".lang-scroll");
    const thumb = track.querySelector(".lang-scroll-thumb");
    let dragOffset = null;

    function update() {
      const range = menu.scrollHeight - menu.clientHeight;
      track.hidden = range <= 0;
      if (range <= 0) return;
      const height = Math.max(24, track.clientHeight * menu.clientHeight / menu.scrollHeight);
      const travel = track.clientHeight - height;
      thumb.style.height = `${height}px`;
      thumb.style.transform = `translateY(${travel * menu.scrollTop / range}px)`;
    }

    menu.addEventListener("scroll", update, { passive: true });
    new ResizeObserver(update).observe(menu);
    track.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      const rect = thumb.getBoundingClientRect();
      dragOffset = event.clientY >= rect.top && event.clientY <= rect.bottom
        ? event.clientY - rect.top : rect.height / 2;
      track.setPointerCapture(event.pointerId);
      move(event);
      event.preventDefault();
    });
    function move(event) {
      if (dragOffset === null) return;
      const top = track.getBoundingClientRect().top;
      const travel = track.clientHeight - thumb.offsetHeight;
      if (travel > 0) {
        menu.scrollTop = (event.clientY - top - dragOffset) / travel *
          (menu.scrollHeight - menu.clientHeight);
      }
    }
    track.addEventListener("pointermove", move);
    track.addEventListener("lostpointercapture", () => { dragOffset = null; });
  }

  function openLangMenu() {
    dom.langMenu.hidden = false;
    dom.langBtn.setAttribute("aria-expanded", "true");
    dom.langMenu.querySelector('[aria-checked="true"]').focus();
  }

  function closeLangMenu(returnFocus) {
    dom.langMenu.hidden = true;
    dom.langBtn.setAttribute("aria-expanded", "false");
    if (returnFocus) dom.langBtn.focus();
  }

  function onLangMenuKey(event) {
    // Mũi tên, Home và phím số của trang dùng để đổi ứng dụng, không chạy khi menu đang mở.
    event.stopPropagation();
    if (event.key === "Escape" || event.key === "Tab") {
      closeLangMenu(true);
      return;
    }
    const items = langItems();
    const current = items.indexOf(document.activeElement);
    const next = {
      ArrowDown: (current + 1) % items.length,
      ArrowUp: (current - 1 + items.length) % items.length,
      Home: 0,
      End: items.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    items[next].focus();
  }

  function pickDownloadAsset(assets) {
    if (!Array.isArray(assets) || assets.length === 0) return null;
    for (const ext of [".exe", ".msi", ".zip"]) {
      const match = assets.find(
        (asset) =>
          typeof asset.name === "string" &&
          asset.name.toLowerCase().endsWith(ext) &&
          typeof asset.browser_download_url === "string"
      );
      if (match) return match;
    }
    return null;
  }

  // Chưa chắc chắn bản mới nhất (đang tải, GitHub giới hạn hoặc lỗi) thì nút tải mở trang release.
  function applyReleaseActions(hasRelease, version, url, repo) {
    const ui = UI_TEXT[currentLang];
    if (hasRelease) {
      dom.btnDownload.className = "btn btn-primary";
      dom.btnDownload.href = url || `https://github.com/${OWNER}/${repo}/releases/latest`;
      dom.btnDownload.removeAttribute("aria-disabled");
      dom.btnDownloadIcon.style.display = "";
      dom.btnDownloadLabel.textContent = version ? `${ui.download} ${version}` : ui.download;
      dom.btnGithubLabel.textContent = ui.githubBtn;
    } else {
      dom.btnDownload.className = "btn btn-soon";
      dom.btnDownload.removeAttribute("href");
      dom.btnDownload.setAttribute("aria-disabled", "true");
      dom.btnDownloadIcon.style.display = "none";
      dom.btnDownloadLabel.textContent = ui.comingSoon;
      dom.btnGithubLabel.textContent = ui.sourceBtn;
    }
    dom.statDownloadsWrap.hidden = !hasRelease;
  }

  const GITHUB_TTL_MS = 15 * 60 * 1000;
  const GITHUB_RETRY_MS = 60 * 1000;
  const GITHUB_MAX_PAUSE_MS = 60 * 60 * 1000;
  const githubMemory = new Map();
  const githubRequests = new Map();
  let githubPausedUntil = Number(safeGetStorage("site_gh_paused_until")) || 0;

  function readGitHubCache(key) {
    if (!githubMemory.has(key)) {
      try {
        const saved = JSON.parse(safeGetStorage(`site_gh_v2_${key}`));
        if (Number.isFinite(saved?.ts) && saved.data) githubMemory.set(key, saved);
      } catch {
        // Bỏ qua cache hỏng, dữ liệu sẽ được tải lại.
      }
    }
    const entry = githubMemory.get(key);
    if (!entry) return null;
    const age = Date.now() - entry.ts;
    return { data: entry.data, fresh: age >= 0 && age <= GITHUB_TTL_MS };
  }

  function writeGitHubCache(key, data) {
    const entry = { ts: Date.now(), data };
    githubMemory.set(key, entry);
    safeSetStorage(`site_gh_v2_${key}`, JSON.stringify(entry));
  }

  // Lưu lại thời điểm được gọi tiếp để tải lại trang cũng không gọi dồn.
  function pauseGitHub(ms) {
    githubPausedUntil = Date.now() + Math.min(Math.max(ms || 0, GITHUB_RETRY_MS), GITHUB_MAX_PAUSE_MS);
    safeSetStorage("site_gh_paused_until", String(githubPausedUntil));
  }

  async function githubGet(path) {
    const wait = githubPausedUntil - Date.now();
    if (wait > 0 && wait <= GITHUB_MAX_PAUSE_MS) throw new Error("GitHub API is paused");

    let res;
    try {
      res = await fetch(`https://api.github.com${path}`, {
        headers: { Accept: "application/vnd.github+json" },
        signal: AbortSignal.timeout(10000),
      });
      if (res.ok) return await res.json();
    } catch (error) {
      pauseGitHub(GITHUB_RETRY_MS);
      throw error;
    }

    if (res.status === 404) return [];
    const limited = res.headers.get("x-ratelimit-remaining") === "0";
    pauseGitHub(
      limited
        ? Number(res.headers.get("x-ratelimit-reset")) * 1000 - Date.now()
        : Number(res.headers.get("retry-after")) * 1000
    );
    throw new Error(`GitHub returned ${res.status}`);
  }

  // Một lượt gọi lấy số sao và số fork của mọi ứng dụng.
  async function fetchRepoCounts() {
    const repos = await githubGet(`/users/${OWNER}/repos?per_page=100`);
    return Object.fromEntries(
      repos.map((repo) => [repo.name, { stars: repo.stargazers_count, forks: repo.forks_count }])
    );
  }

  async function fetchReleaseInfo(repo) {
    const releases = [];
    for (let page = 1; page <= 5; page += 1) {
      const batch = await githubGet(`/repos/${OWNER}/${repo}/releases?per_page=100&page=${page}`);
      releases.push(...batch.filter((release) => !release.draft));
      if (batch.length < 100) break;
    }
    if (releases.length === 0) return { hasRelease: false };

    const latest = releases.find((release) => !release.prerelease) || releases[0];
    return {
      hasRelease: true,
      version: latest.tag_name,
      url: pickDownloadAsset(latest.assets)?.browser_download_url || null,
      downloads: releases
        .flatMap((release) => release.assets)
        .reduce((total, asset) => total + asset.download_count, 0),
    };
  }

  function refreshGitHub(key, load) {
    if (readGitHubCache(key)?.fresh) return Promise.resolve();
    if (!githubRequests.has(key)) {
      const request = load()
        .then((data) => writeGitHubCache(key, data))
        .catch(() => {}) // Giữ số liệu đã lưu khi GitHub không trả dữ liệu.
        .finally(() => githubRequests.delete(key));
      githubRequests.set(key, request);
    }
    return githubRequests.get(key);
  }

  // Mỗi chữ số là một dải 0-9 lặp hai lần, cuộn tại chỗ tới số cần hiện.
  function createCounter(el) {
    let shown = "";

    return {
      reset() {
        shown = "";
      },
      show(num) {
        const text = formatCount(num);
        if (text === shown) return;

        // Khác kiểu số (thêm chữ số, thêm dấu phẩy) thì dựng lại và cuộn từ 0.
        if (text.replace(/\d/g, "0") !== shown.replace(/\d/g, "0")) {
          el.replaceChildren(
            ...[...text].map((char, i) => {
              const cell = document.createElement("span");
              if (!/\d/.test(char)) {
                cell.textContent = char;
                return cell;
              }
              const strip = document.createElement("span");
              cell.className = "digit";
              strip.className = "digit-strip";
              strip.textContent = "01234567890123456789".split("").join("\n");
              strip.style.transitionDelay = `${i * 70}ms`;
              cell.appendChild(strip);
              return cell;
            })
          );
          el.getBoundingClientRect(); // Chốt vị trí đầu để trình duyệt chạy chuyển động.
        }

        shown = text;
        el.setAttribute("aria-label", text);
        [...text].forEach((char, i) => {
          const strip = el.children[i].firstElementChild;
          if (strip) strip.style.transform = `translateY(${-(10 + Number(char)) * 5}%)`;
        });
      },
    };
  }

  const starCounter = createCounter(dom.statStars);
  const forkCounter = createCounter(dom.statForks);
  const downloadCounter = createCounter(dom.statDownloads);
  const homeStarCounter = createCounter(dom.homeStatStars);
  const homeForkCounter = createCounter(dom.homeStatForks);
  const homeDownloadCounter = createCounter(dom.homeStatDownloads);

  const STATIC_STATS_KEY = "site_static_stats_v1";
  let staticStatsMemory = null;
  let staticStatsRequest = null;

  function readStaticStatsCache() {
    if (!staticStatsMemory) {
      try {
        const saved = JSON.parse(safeGetStorage(STATIC_STATS_KEY));
        if (Number.isFinite(saved?.ts) && saved.data?.totals) staticStatsMemory = saved;
      } catch {
        // Bỏ qua cache hỏng, tải lại tệp stats.json.
      }
    }
    if (!staticStatsMemory) return null;
    const age = Date.now() - staticStatsMemory.ts;
    return { data: staticStatsMemory.data, fresh: age >= 0 && age <= GITHUB_TTL_MS };
  }

  function loadStaticStats() {
    const cached = readStaticStatsCache();
    if (cached?.fresh) return Promise.resolve(cached.data);
    if (!staticStatsRequest) {
      staticStatsRequest = fetch("./stats.json", { cache: "no-cache" })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (data?.totals) {
            const entry = { ts: Date.now(), data };
            staticStatsMemory = entry;
            safeSetStorage(STATIC_STATS_KEY, JSON.stringify(entry));
            return data;
          }
          return cached?.data || null;
        })
        .catch(() => cached?.data || null)
        .finally(() => {
          staticStatsRequest = null;
        });
    }
    return staticStatsRequest;
  }

  function renderHomeStats(resetCounters) {
    const totals = readStaticStatsCache()?.data?.totals;
    if (!totals) {
      dom.homeStats.hidden = true;
      return;
    }
    dom.homeStats.hidden = false;
    if (resetCounters) {
      homeStarCounter.reset();
      homeForkCounter.reset();
      homeDownloadCounter.reset();
    }
    homeStarCounter.show(totals.stars);
    homeForkCounter.show(totals.forks);
    homeDownloadCounter.show(totals.downloads);
  }

  function renderGitHubStats(app) {
    if (APPS[activeIndex] !== app) return;
    const fallback = readStaticStatsCache()?.data?.repos?.[app.repo];
    const counts = readGitHubCache("repos")?.data[app.repo] || fallback;
    const releases = readGitHubCache(app.repo);
    const latest = releases?.fresh ? releases.data : {};
    const hasRelease = releases?.data?.hasRelease ?? fallback?.hasRelease ?? app.hasRelease;
    applyReleaseActions(hasRelease, latest.version || fallback?.version, latest.url, app.repo);
    starCounter.show(counts?.stars);
    forkCounter.show(counts?.forks);
    downloadCounter.show(releases?.data?.downloads ?? fallback?.downloads);
  }

  function updateGitHubStats(app) {
    const render = () => renderGitHubStats(app);
    render();
    refreshGitHub("repos", fetchRepoCounts).then(render);
    refreshGitHub(app.repo, () => fetchReleaseInfo(app.repo)).then(render);
  }

  function renderBannerTabs(app) {
    if (app.media.length <= 1) {
      dom.bannerTabs.hidden = true;
      dom.bannerTabs.innerHTML = "";
      return;
    }

    dom.bannerTabs.hidden = false;
    dom.bannerTabs.innerHTML = "";
    app.media.forEach((item, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "banner-tab";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(i === activeMediaIndex));
      btn.tabIndex = i === activeMediaIndex ? 0 : -1;
      btn.textContent = item.label[currentLang];
      btn.addEventListener("click", () => selectMedia(i));
      btn.addEventListener("pointerenter", () => {
        preloadMedia(item);
        preloadVideo(item);
      });
      dom.bannerTabs.appendChild(btn);
    });
    dom.bannerTabs.appendChild(bannerThumb);
    movePill(bannerThumb, false);
    scrollTabIntoView(dom.bannerTabs.children[activeMediaIndex], false);
  }

  function getMediaSrc(item) {
    if (!item) return "";
    const src = item.src.replace("-en.", `-${currentLang}.`);
    if (!["es", "pt", "de", "ru", "fr"].includes(currentLang)) return src;
    return `${src.split("?")[0]}?v=14`;
  }

  // Banner động: tệp MP4 nằm cạnh ảnh WebP khung đầu, cùng tên.
  function getMediaVideo(item) {
    return item.animated ? getMediaSrc(item).replace(".webp", ".mp4") : "";
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const preloadedMedia = new Set();
  let bannerLoadTimer = 0;
  let bannerFadeIn = true;

  function preloadMedia(item) {
    const src = getMediaSrc(item);
    if (!src || preloadedMedia.has(src)) return;
    preloadedMedia.add(src);
    new Image().src = src;
  }

  const videoBlobs = new Map();
  const pendingVideos = new Set();
  let preloads = new AbortController();
  let scenesQueued = false;

  // Giữ sẵn video trong bộ nhớ để bấm sang cảnh là phát ngay.
  async function preloadVideo(item) {
    const src = getMediaVideo(item);
    if (!src || videoBlobs.has(src) || pendingVideos.has(src)) return;
    if (reducedMotion.matches || navigator.connection?.saveData) return;
    pendingVideos.add(src);
    try {
      const response = await fetch(src, { priority: "low", signal: preloads.signal });
      if (response.ok) videoBlobs.set(src, URL.createObjectURL(await response.blob()));
    } catch {
      // Lỗi mạng hoặc bị hủy: khi bấm sẽ tải trực tiếp.
    } finally {
      pendingVideos.delete(src);
    }
  }

  // Cảnh đang xem đã chạy: tải sẵn các cảnh còn lại, lần lượt từng video.
  async function preloadScenes() {
    const { media, isHome } = APPS[activeIndex];
    if (isHome || scenesQueued) return;
    scenesQueued = true;
    const { signal } = preloads;
    media.forEach(preloadMedia);
    for (const item of [...media.slice(activeMediaIndex + 1), ...media.slice(0, activeMediaIndex + 1)]) {
      if (signal.aborted) return;
      await preloadVideo(item);
    }
  }

  // Nhường băng thông cho cảnh vừa chọn.
  function cancelPreloads() {
    preloads.abort();
    preloads = new AbortController();
    scenesQueued = false;
  }

  function finishBannerLoad(event) {
    window.clearTimeout(bannerLoadTimer);
    dom.bannerFrame.classList.remove("is-loading");
    dom.bannerFrame.setAttribute("aria-busy", "false");
    if (event.type !== "load") return;

    if (bannerFadeIn) {
      dom.bannerMedia.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 200,
        easing: "cubic-bezier(0.23, 1, 0.32, 1)",
      });
    }
    const app = APPS[activeIndex];
    if (app.isHome) return;
    const item = app.media[activeMediaIndex];
    playBannerVideo(item);
    if (!item.animated || reducedMotion.matches) preloadScenes();
  }

  dom.bannerMedia.addEventListener("load", finishBannerLoad);
  dom.bannerMedia.addEventListener("error", finishBannerLoad);
  dom.bannerVideo.addEventListener("playing", () => dom.bannerVideo.classList.add("is-visible"));
  dom.bannerVideo.addEventListener("canplaythrough", preloadScenes);

  let canvasPlayback = null;
  let bannerVideoSrc = "";

  // Trình duyệt chặn tự phát (chế độ chặn của Edge, tiết kiệm pin trên iPhone): vẽ video lên canvas.
  function playOnCanvas(src) {
    stopBannerVideo();
    const playback = new AbortController();
    canvasPlayback = playback;
    bannerVideoSrc = src;
    BannerPlayer.start(dom.bannerCanvas, videoBlobs.get(src) || src, {
      signal: playback.signal,
      onFirstFrame: () => {
        dom.bannerCanvas.classList.add("is-visible");
        preloadScenes();
      },
    }).catch(() => {
      // Không vẽ được thì giữ ảnh tĩnh.
    });
  }

  function stopBannerVideo() {
    cancelPreloads();
    bannerVideoSrc = "";
    canvasPlayback?.abort();
    canvasPlayback = null;
    dom.bannerCanvas.classList.remove("is-visible");
    dom.bannerVideo.classList.remove("is-visible");
    if (!dom.bannerVideo.hasAttribute("src")) return;
    dom.bannerVideo.pause();
    dom.bannerVideo.removeAttribute("src");
    dom.bannerVideo.load();
  }

  // Ảnh tĩnh hiện trước, video của cảnh đang xem phát sau đó.
  function playBannerVideo(item) {
    const video = getMediaVideo(item);
    if (!video || bannerVideoSrc === video) return;
    bannerVideoSrc = video;
    const reduced = reducedMotion.matches;
    dom.bannerVideo.controls = reduced;
    dom.bannerVideo.classList.toggle("is-visible", reduced);
    dom.bannerVideo.poster = reduced ? getMediaSrc(item) : "";
    dom.bannerVideo.preload = reduced ? "none" : "auto";
    dom.bannerVideo.src = videoBlobs.get(video) || video;
    if (reduced) return;
    dom.bannerVideo.play().catch((error) => {
      if (error.name === "NotAllowedError" && bannerVideoSrc === video) playOnCanvas(video);
    });
  }

  // Tiến trình đồ họa của trình duyệt khởi động lại thì video mất bộ giải mã và dừng hẳn: phát lại cảnh đó.
  let lastVideoRetry = -Infinity;
  dom.bannerVideo.addEventListener("error", () => {
    if (!bannerVideoSrc || dom.bannerVideo.error?.code !== MediaError.MEDIA_ERR_DECODE) return;
    if (performance.now() - lastVideoRetry < 5000) return;
    lastVideoRetry = performance.now();
    bannerVideoSrc = "";
    playBannerVideo(APPS[activeIndex].media[activeMediaIndex]);
  });

  function setBannerMedia(item, app) {
    const src = getMediaSrc(item);
    const label = `${app.name} — ${item.label[currentLang]}`;
    dom.bannerMedia.alt = label;
    dom.bannerVideo.setAttribute("aria-label", label);
    if (dom.bannerMedia.getAttribute("src") === src) {
      if (dom.bannerMedia.complete) playBannerVideo(item);
      return;
    }

    stopBannerVideo();
    window.clearTimeout(bannerLoadTimer);
    dom.bannerFrame.classList.remove("is-loading");
    dom.bannerFrame.setAttribute("aria-busy", "true");
    dom.bannerMedia.src = src;
    // Ảnh đã tải sẵn thì đổi ngay, không mờ dần từ khung trống.
    bannerFadeIn = !dom.bannerMedia.complete;
    bannerLoadTimer = window.setTimeout(() => dom.bannerFrame.classList.add("is-loading"), 120);
  }

  function scrollTabIntoView(tab, smooth = true) {
    const list = dom.bannerTabs;
    list.scrollTo({
      left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2,
      behavior: smooth && !reducedMotion.matches ? "smooth" : "auto",
    });
  }

  function selectMedia(mediaIdx) {
    const app = APPS[activeIndex];
    if (mediaIdx === activeMediaIndex || !app.media[mediaIdx]) return;
    activeMediaIndex = mediaIdx;
    setBannerMedia(app.media[mediaIdx], app);

    dom.bannerTabs.querySelectorAll(".banner-tab").forEach((tab, i) => {
      const selected = i === mediaIdx;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (selected) scrollTabIntoView(tab);
    });
    movePill(bannerThumb, true);
  }

  dom.bannerTabs.addEventListener("keydown", (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    event.stopPropagation();
    const count = APPS[activeIndex].media.length;
    selectMedia((activeMediaIndex + step + count) % count);
    dom.bannerTabs.children[activeMediaIndex].focus({ preventScroll: true });
  });

  // Đưa ô nổi tới nút đang chọn trong thanh.
  function movePill(pill, animate) {
    const activeBtn = pill?.parentElement?.querySelector('[aria-selected="true"]');
    if (!activeBtn) return;

    if (!animate) pill.classList.add("no-anim");
    pill.style.width = `${activeBtn.offsetWidth}px`;
    pill.style.transform = `translate3d(${activeBtn.offsetLeft}px, 0, 0)`;

    if (!animate) {
      void pill.offsetWidth;
      requestAnimationFrame(() => pill.classList.remove("no-anim"));
    }
  }

  function snapPills() {
    movePill(dockPill, false);
    movePill(bannerThumb, false);
  }

  function renderDock() {
    dom.appDock.innerHTML = "";
    dockPill = document.createElement("span");
    dockPill.className = "dock-pill no-anim";
    dockPill.setAttribute("aria-hidden", "true");
    dom.appDock.appendChild(dockPill);

    APPS.forEach((app, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dock-item";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(index === activeIndex));
      btn.setAttribute("aria-controls", "stage-wrap");
      btn.setAttribute("tabindex", index === activeIndex ? "0" : "-1");
      btn.innerHTML = app.isHome
        ? `${HOME_SVG}<span class="dock-label">${app.dockLabel}</span>`
        : `<img class="dock-icon" src="${app.icon}" alt=""><span class="dock-label">${app.dockLabel}</span>`;
      btn.addEventListener("click", () => selectApp(index));
      if (!app.isHome) {
        btn.addEventListener("pointerenter", () => {
          preloadMedia(app.media[0]);
          preloadVideo(app.media[0]);
        });
      }
      dom.appDock.appendChild(btn);
    });
    dom.appDock.addEventListener(
      "wheel",
      (event) => {
        if (dom.appDock.scrollWidth <= dom.appDock.clientWidth) return;
        if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
          event.preventDefault();
          dom.appDock.scrollLeft += event.deltaY;
        }
      },
      { passive: false }
    );
  }

  function replaySlide(el, direction) {
    el.classList.remove("slide-next", "slide-prev");
    if (!direction) return;
    void el.offsetWidth;
    el.classList.add(direction === "prev" ? "slide-prev" : "slide-next");
  }

  function createHomeSilk(canvas) {
    const noop = { start() {}, stop() {}, pause() {}, resize() {} };
    if (!canvas) return noop;
    const gl = canvas.getContext("webgl2", { antialias: true, alpha: false });
    if (!gl) return noop;

    const VS = `#version 300 es
precision highp float;
in vec2 aUv;
uniform float uPhase;
uniform float uSeed;
uniform float uYOffset;
uniform float uWidth;
uniform float uTilt;
uniform float uAspect;
out vec2 vUv;
out vec3 vNormal;
out vec3 vWorldPos;

vec3 evalSilk(vec2 uv) {
  float x = (uv.x - 0.5) * 9.6;
  float v = uv.y - 0.5;
  float t = uPhase + uSeed;

  float spineY =
    0.34 * sin(x * 0.92 - t) +
    0.16 * sin(x * 1.65 + t * 2.0 + uSeed * 0.7) +
    0.07 * cos(x * 2.4 - t);

  float twist =
    0.64 * sin(x * 0.85 - t + uSeed * 1.3) +
    0.32 * cos(x * 1.45 + t);

  float localY = v * uWidth * cos(twist) + 0.11 * sin(v * 5.0 + x * 1.5 - t);
  float localZ = v * uWidth * sin(twist) + 0.28 * cos(x * 1.15 - t + v * 2.4);

  float y = uYOffset + spineY + x * uTilt + localY;
  float z = -0.35 + localZ + 0.18 * sin(x * 0.8 + t);
  return vec3(x, y, z);
}

void main() {
  vUv = aUv;
  vec3 p = evalSilk(aUv);
  float eps = 0.004;
  vec3 px = evalSilk(aUv + vec2(eps, 0.0));
  vec3 py = evalSilk(aUv + vec2(0.0, eps));
  vNormal = normalize(cross(px - p, py - p));
  vWorldPos = p;

  vec3 camPos = vec3(0.0, 0.0, 2.55);
  vec3 rel = p - camPos;
  float coverScale = max(1.0, uAspect / (16.0 / 9.0));
  float f = 1.85 * coverScale;
  float z = max(0.25, -rel.z);
  gl_Position = vec4((rel.x * f) / (z * uAspect), (rel.y * f) / z, (z - 0.25) / 6.0 - 0.5, 1.0);
}`;

    const FS = `#version 300 es
precision highp float;
in vec2 vUv;
in vec3 vNormal;
in vec3 vWorldPos;
uniform float uOpacity;
uniform float uShade;
out vec4 fragColor;

void main() {
  vec3 N = normalize(gl_FrontFacing ? vNormal : -vNormal);
  vec3 V = normalize(vec3(0.0, 0.0, 2.55) - vWorldPos);

  vec3 L1 = normalize(vec3(-0.35, 0.85, 0.65));
  vec3 L2 = normalize(vec3(0.75, -0.55, 0.45));
  vec3 H1 = normalize(L1 + V);
  vec3 H2 = normalize(L2 + V);

  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float fresnel = pow(1.0 - ndv, 2.35);

  float diff1 = max(dot(N, L1), 0.0);
  float diff2 = max(dot(N, L2), 0.0);
  float spec1 = pow(max(dot(N, H1), 0.0), 42.0);
  float spec2 = pow(max(dot(N, H2), 0.0), 18.0);

  float edge = smoothstep(0.0, 0.14, vUv.y) * smoothstep(1.0, 0.86, vUv.y);
  float rimEdge = pow(max(0.0, 1.0 - min(vUv.y, 1.0 - vUv.y) * 9.0), 2.0);

  float lum =
    0.025 * uShade +
    (diff1 * 0.42 + diff2 * 0.14) * uShade +
    fresnel * 0.88 +
    spec1 * 0.92 +
    spec2 * 0.28 +
    rimEdge * 0.52;

  vec3 col = vec3(lum * 0.97, lum * 0.99, lum * 1.04);
  col = pow(clamp(col, 0.0, 1.0), vec3(0.92));

  float alpha = uOpacity * edge;
  fragColor = vec4(col, alpha);
}`;

    function compile(type, src) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        gl.deleteShader(s);
        return null;
      }
      return s;
    }

    const vs = compile(gl.VERTEX_SHADER, VS);
    const fs = compile(gl.FRAGMENT_SHADER, FS);
    if (!vs || !fs) return noop;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return noop;
    gl.useProgram(prog);

    const NX = 160;
    const NY = 40;
    const verts = [];
    const indices = [];
    for (let j = 0; j <= NY; j += 1) {
      for (let i = 0; i <= NX; i += 1) {
        verts.push(i / NX, j / NY);
      }
    }
    for (let j = 0; j < NY; j += 1) {
      for (let i = 0; i < NX; i += 1) {
        const a = j * (NX + 1) + i;
        const b = a + 1;
        const c = a + (NX + 1);
        const d = c + 1;
        indices.push(a, b, c, b, d, c);
      }
    }

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "aUv");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const ebo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ebo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(indices), gl.STATIC_DRAW);

    const uPhase = gl.getUniformLocation(prog, "uPhase");
    const uSeed = gl.getUniformLocation(prog, "uSeed");
    const uYOffset = gl.getUniformLocation(prog, "uYOffset");
    const uWidth = gl.getUniformLocation(prog, "uWidth");
    const uTilt = gl.getUniformLocation(prog, "uTilt");
    const uAspect = gl.getUniformLocation(prog, "uAspect");
    const uOpacity = gl.getUniformLocation(prog, "uOpacity");
    const uShade = gl.getUniformLocation(prog, "uShade");

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.disable(gl.DEPTH_TEST);

    const layers = [
      { seed: 0.2, y: 0.18, width: 0.92, tilt: -0.09, op: 0.62, shade: 0.72 },
      { seed: 1.85, y: -0.06, width: 0.78, tilt: 0.07, op: 0.78, shade: 0.92 },
      { seed: 3.4, y: -0.28, width: 0.86, tilt: -0.05, op: 0.84, shade: 1.05 },
      { seed: 4.9, y: 0.02, width: 0.56, tilt: 0.11, op: 0.58, shade: 0.86 },
    ];

    let rafId = 0;
    let startTime = 0;
    const TWO_PI = Math.PI * 2;
    const PERIOD_MS = 6000;

    function resize() {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const pw = Math.round(w * dpr);
      const ph = Math.round(h * dpr);
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uAspect, w / h);
    }

    function draw(phase) {
      gl.clearColor(0.018, 0.022, 0.035, 1.0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uPhase, phase);
      for (const l of layers) {
        gl.uniform1f(uSeed, l.seed);
        gl.uniform1f(uYOffset, l.y);
        gl.uniform1f(uWidth, l.width);
        gl.uniform1f(uTilt, l.tilt);
        gl.uniform1f(uOpacity, l.op);
        gl.uniform1f(uShade, l.shade);
        gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_INT, 0);
      }
    }

    function tick(now) {
      if (!startTime) startTime = now;
      const elapsed = now - startTime;
      const phase = ((elapsed % PERIOD_MS) / PERIOD_MS) * TWO_PI;
      draw(phase);
      rafId = requestAnimationFrame(tick);
    }

    function start() {
      canvas.hidden = false;
      resize();
      const reduced =
        window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
        draw(0.25 * TWO_PI);
        return;
      }
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function pause() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    function stop() {
      pause();
      canvas.hidden = true;
    }

    return { start, stop, pause, resize };
  }

  const homeSilk = createHomeSilk(dom.homeSilk);

  function renderApp(direction, scrollDock) {
    const app = APPS[activeIndex];
    const ui = UI_TEXT[currentLang];

    applyPalette(app);
    dom.footerCopy.textContent = ui.copyright;

    const dockButtons = dom.appDock.querySelectorAll(".dock-item");
    dockButtons.forEach((btn, i) => {
      const selected = i === activeIndex;
      btn.setAttribute("aria-selected", String(selected));
      btn.setAttribute("tabindex", selected ? "0" : "-1");
      if (selected && scrollDock) {
        btn.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
      }
    });
    movePill(dockPill, Boolean(direction));

    if (app.isHome) {
      const h = HOME_TEXT[currentLang];
      dom.homeEyebrow.textContent = h.eyebrow;
      dom.homeLine1.textContent = h.line1;
      dom.homeLine2.textContent = h.line2;
      dom.homeSub1.textContent = h.sub1;
      dom.homeSub2.textContent = h.sub2;
      dom.homeThanks.textContent = h.thanks;
      dom.homeStatStarsLabel.textContent = ui.starsLabel;
      dom.homeStatForksLabel.textContent = ui.forksLabel;
      dom.homeStatDownloadsLabel.textContent = ui.downloadsLabel;
      dom.homeHero.hidden = false;
      dom.heroSplit.hidden = true;
      stopBannerVideo();
      homeSilk.start();
      replaySlide(dom.homeHero, direction);
      renderHomeStats(Boolean(direction));
      loadStaticStats().then(() => {
        if (APPS[activeIndex]?.isHome) renderHomeStats(false);
      });
      return;
    }

    homeSilk.stop();
    dom.homeHero.hidden = true;
    dom.heroSplit.hidden = false;

    const t = app[currentLang];
    const firstMedia = app.media[activeMediaIndex] || app.media[0];

    dom.headlineLine1.textContent = t.line1;
    dom.headlineLine2.textContent = t.line2;
    dom.heroIntro.textContent = t.intro;

    dom.btnGithub.href = `https://github.com/${OWNER}/${app.repo}`;

    dom.statStarsLabel.textContent = ui.starsLabel;
    dom.statForksLabel.textContent = ui.forksLabel;
    dom.statDownloadsLabel.textContent = ui.downloadsLabel;

    setBannerMedia(firstMedia, app);
    renderBannerTabs(app);

    replaySlide(dom.heroCopy, direction);
    if (direction) {
      starCounter.reset();
      forkCounter.reset();
      downloadCounter.reset();
    }
    updateGitHubStats(app);
  }

  // Mỗi ứng dụng có link riêng, ví dụ /puwpet: tệp puwpet.html mang ảnh chia sẻ rồi đưa người xem về đây.
  // Mở trang thẳng từ ổ đĩa thì không đổi được đường dẫn, nên vẫn dùng dấu #.
  function showAddress() {
    const { id, isHome, link = id } = APPS[activeIndex];
    history.replaceState(null, "", window.location.protocol === "file:" ? `#${id}` : `/${isHome ? "" : link}`);
  }

  function selectApp(index) {
    const nextIndex = (index + APPS.length) % APPS.length;
    if (nextIndex === activeIndex) return;
    const direction = nextIndex >= activeIndex ? "next" : "prev";
    activeIndex = nextIndex;
    activeMediaIndex = 0;
    renderApp(direction, true);
    showAddress();
  }

  function initFromHash() {
    const hash = window.location.hash.replace(/^#/, "").trim();
    const found = APPS.findIndex((app) => app.id === hash);
    return found >= 0 ? found : 0;
  }

  dom.homeLink.addEventListener("click", (e) => {
    e.preventDefault();
    selectApp(0);
  });

  dom.contactBtn.addEventListener("click", openContact);
  dom.langBtn.addEventListener("click", () => {
    if (dom.langMenu.hidden) openLangMenu();
    else closeLangMenu(true);
  });
  dom.langMenu.addEventListener("keydown", onLangMenuKey);
  document.addEventListener("pointerdown", (event) => {
    if (!dom.langMenu.hidden && !event.target.closest("#lang-btn, .lang-popup")) closeLangMenu(false);
  });
  dom.themeToggle.addEventListener("click", () => {
    dom.themeToggle.classList.add("can-morph");
    applyTheme(currentTheme === "dark" ? "light" : "dark");
  });

  document.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const tag = event.target && event.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      selectApp(activeIndex + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectApp(activeIndex - 1);
    } else if (event.key === "0" || event.key === "Home") {
      selectApp(0);
    } else {
      const num = Number(event.key);
      if (Number.isInteger(num) && num >= 1 && num < APPS.length) {
        selectApp(num);
      }
    }
  });

  activeIndex = initFromHash();
  showAddress();
  renderLangMenu();
  setupLangScroll();
  renderDock();
  applyTheme(currentTheme);
  applyLang(currentLang, true);
  snapPills();
  document.addEventListener("visibilitychange", () => {
    const app = APPS[activeIndex];
    if (document.hidden) homeSilk.pause();
    else if (app.isHome) homeSilk.start();
    else updateGitHubStats(app);
  });
  window.addEventListener("resize", () => {
    snapPills();
    homeSilk.resize();
  });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(snapPills);
  }
})();
