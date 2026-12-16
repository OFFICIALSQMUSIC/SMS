export type LangCode = "en" | "ru" | "ar" | "fr" | "ja" | "es" | "de";

export const siteMeta = {
  name: "SQMUSIC",
  titleDefault: "SQMUSIC | Official Website",
  description:
    "SQMUSIC — sound, technology and culture. Electronic music, releases and live experiences.",
  url: "https://site.sqmusic.site",
  spotifyArtist: "https://open.spotify.com/artist/3LzCBWyTpveD4qpCfdk3T1",
  ogImage: "https://site.sqmusic.site/og.png",
};

type PageBlock = {
  title: string;
  updatedAt: string;
  paragraphs: string[];
};

type PagesMap = Record<
  string,
  Partial<Record<LangCode, PageBlock>> & { en: PageBlock }
>;

const pages: PagesMap = {
  about: {
    en: {
      title: "About",
      updatedAt: "2026-12-10",
      paragraphs: [
        "SQMUSIC is a platform dedicated to electronic music culture, immersive live experiences and the dialogue between technology and emotion.",
        "We present artistic projects, releases and stories that shape the future of sound.",
      ],
    },
    ru: {
      title: "О проекте",
      updatedAt: "2026-12-10",
      paragraphs: [
        "SQMUSIC — платформа электронной музыки, живых шоу и диалога технологий с эмоцией.",
        "Мы показываем релизы, проекты и истории, которые формируют звук будущего.",
      ],
    },
    ar: {
      title: "حول",
      updatedAt: "2026-12-10",
      paragraphs: [
        "SQMUSIC منصة مخصصة لثقافة الموسيقى الإلكترونية والتجارب الحية والحوار بين التكنولوجيا والعاطفة.",
        "نقدم مشاريع فنية وإصدارات وقصصًا تشكل مستقبل الصوت.",
      ],
    },
    fr: {
      title: "À propos",
      updatedAt: "2026-12-10",
      paragraphs: [
        "SQMUSIC est une plateforme dédiée à la culture de la musique électronique, aux expériences live immersives et au dialogue entre technologie et émotion.",
        "Nous présentons des projets artistiques, des sorties et des histoires qui façonnent le futur du son.",
      ],
    },
    ja: {
      title: "について",
      updatedAt: "2026-12-10",
      paragraphs: [
        "SQMUSICは、エレクトロニックミュージックの文化、没入型ライブ、テクノロジーと感情の対話に取り組むプラットフォームです。",
        "音の未来を形づくる作品、リリース、ストーリーを発信します。",
      ],
    },
    es: {
      title: "Acerca de",
      updatedAt: "2026-12-10",
      paragraphs: [
        "SQMUSIC es una plataforma dedicada a la cultura de la música electrónica, experiencias en vivo inmersivas y el diálogo entre tecnología y emoción.",
        "Presentamos proyectos artísticos, lanzamientos e historias que dan forma al futuro del sonido.",
      ],
    },
    de: {
      title: "Über uns",
      updatedAt: "2026-12-10",
      paragraphs: [
        "SQMUSIC ist eine Plattform für elektronische Musikkultur, immersive Live-Erlebnisse und den Dialog zwischen Technologie und Emotion.",
        "Wir präsentieren künstlerische Projekte, Releases und Geschichten, die die Zukunft des Sounds prägen.",
      ],
    },
  },
  biography: {
    en: {
      title: "Biography",
      updatedAt: "2026-12-10",
      paragraphs: [
        "SQMUSIC is a music producer and label focused on electronic sound, visual culture and modern performance.",
        "From studio releases to live concepts — the project explores rhythm, atmosphere and digital identity.",
      ],
    },
    ru: {
      title: "Биография",
      updatedAt: "2026-12-10",
      paragraphs: [
        "SQMUSIC — продюсер и лейбл: электроника, визуальная культура и современный перформанс.",
        "От студийных релизов до live-концепций — ритм, атмосфера и цифровая идентичность.",
      ],
    },
    ar: {
      title: "السيرة",
      updatedAt: "2026-12-10",
      paragraphs: [
        "SQMUSIC منتج وعلامة تركز على الصوت الإلكتروني والثقافة البصرية والأداء الحديث.",
        "من الإصدارات الاستوديو إلى مفاهيم العروض الحية — الإيقاع والأجواء والهوية الرقمية.",
      ],
    },
    fr: {
      title: "Biographie",
      updatedAt: "2026-12-10",
      paragraphs: [
        "SQMUSIC est un producteur et un label centrés sur le son électronique, la culture visuelle et la performance moderne.",
        "Des sorties studio aux concepts live — rythme, atmosphère et identité numérique.",
      ],
    },
    ja: {
      title: "バイオグラフィー",
      updatedAt: "2026-12-10",
      paragraphs: [
        "SQMUSICは、エレクトロニックサウンド、ヴィジュアル、現代的なパフォーマンスに取り組むプロデューサー／レーベルです。",
        "スタジオリリースからライブコンセプトまで — リズム、空気感、デジタルなアイデンティティを探求します。",
      ],
    },
    es: {
      title: "Biografía",
      updatedAt: "2026-12-10",
      paragraphs: [
        "SQMUSIC es un productor y sello centrado en el sonido electrónico, la cultura visual y el performance moderno.",
        "Desde lanzamientos de estudio hasta conceptos en vivo: ritmo, atmósfera e identidad digital.",
      ],
    },
    de: {
      title: "Biografie",
      updatedAt: "2026-12-10",
      paragraphs: [
        "SQMUSIC ist Produzent und Label mit Fokus auf elektronischen Sound, visuelle Kultur und moderne Performance.",
        "Von Studio-Releases bis Live-Konzepten — Rhythmus, Atmosphäre und digitale Identität.",
      ],
    },
  },
  music: {
    en: {
      title: "Music",
      updatedAt: "2026-12-10",
      paragraphs: [
        "Listen to the latest releases and catalog on Spotify.",
        "Follow SQMUSIC for new tracks, EPs and updates.",
      ],
    },
    ru: {
      title: "Музыка",
      updatedAt: "2026-12-10",
      paragraphs: [
        "Слушайте новые релизы и каталог в Spotify.",
        "Подписывайтесь на SQMUSIC — треки, EP и новости.",
      ],
    },
    ar: {
      title: "الموسيقى",
      updatedAt: "2026-12-10",
      paragraphs: [
        "استمع إلى أحدث الإصدارات والكتالوج على Spotify.",
        "تابع SQMUSIC للمسارات والألبومات والتحديثات.",
      ],
    },
    fr: {
      title: "Musique",
      updatedAt: "2026-12-10",
      paragraphs: [
        "Écoutez les dernières sorties et le catalogue sur Spotify.",
        "Suivez SQMUSIC pour les nouveaux titres, EP et actus.",
      ],
    },
    ja: {
      title: "ミュージック",
      updatedAt: "2026-12-10",
      paragraphs: [
        "最新リリースとカタログはSpotifyで。",
        "SQMUSICをフォローして新曲やEPをチェック。",
      ],
    },
    es: {
      title: "Música",
      updatedAt: "2026-12-10",
      paragraphs: [
        "Escucha los últimos lanzamientos y el catálogo en Spotify.",
        "Sigue a SQMUSIC para nuevos temas, EPs y novedades.",
      ],
    },
    de: {
      title: "Musik",
      updatedAt: "2026-12-10",
      paragraphs: [
        "Höre die neuesten Releases und den Katalog auf Spotify.",
        "Folge SQMUSIC für neue Tracks, EPs und Updates.",
      ],
    },
  },
  live: {
    en: {
      title: "Live",
      updatedAt: "2026-12-10",
      paragraphs: ["Live dates and experiences will appear here."],
    },
    ru: {
      title: "Live",
      updatedAt: "2026-12-10",
      paragraphs: ["Даты выступлений появятся здесь."],
    },
    ar: {
      title: "مباشر",
      updatedAt: "2026-12-10",
      paragraphs: ["ستظهر مواعيد العروض هنا."],
    },
    fr: {
      title: "Live",
      updatedAt: "2026-12-10",
      paragraphs: ["Les dates live apparaîtront ici."],
    },
    ja: {
      title: "ライブ",
      updatedAt: "2026-12-10",
      paragraphs: ["ライブ日程はこちらに掲載されます。"],
    },
    es: {
      title: "En vivo",
      updatedAt: "2026-12-10",
      paragraphs: ["Las fechas en vivo aparecerán aquí."],
    },
    de: {
      title: "Live",
      updatedAt: "2026-12-10",
      paragraphs: ["Live-Termine erscheinen hier."],
    },
  },
  privacy: {
    en: {
      title: "Privacy Policy",
      updatedAt: "2026-12-10",
      paragraphs: [
        "We respect your privacy. This site may use basic technical data needed to run the service.",
        "Contact: sqmusic.business@gmail.com",
      ],
    },
    ru: {
      title: "Конфиденциальность",
      updatedAt: "2026-12-10",
      paragraphs: [
        "Мы уважаем вашу конфиденциальность. Сайт может использовать технические данные для работы сервиса.",
        "Контакт: sqmusic.business@gmail.com",
      ],
    },
    ar: {
      title: "الخصوصية",
      updatedAt: "2026-12-10",
      paragraphs: [
        "نحترم خصوصيتك. قد يستخدم الموقع بيانات تقنية أساسية لتشغيل الخدمة.",
        "التواصل: sqmusic.business@gmail.com",
      ],
    },
    fr: {
      title: "Confidentialité",
      updatedAt: "2026-12-10",
      paragraphs: [
        "Nous respectons votre vie privée. Le site peut utiliser des données techniques de base pour fonctionner.",
        "Contact : sqmusic.business@gmail.com",
      ],
    },
    ja: {
      title: "プライバシー",
      updatedAt: "2026-12-10",
      paragraphs: [
        "プライバシーを尊重します。サイト運営に必要な基本的な技術データを使用する場合があります。",
        "連絡先: sqmusic.business@gmail.com",
      ],
    },
    es: {
      title: "Privacidad",
      updatedAt: "2026-12-10",
      paragraphs: [
        "Respetamos tu privacidad. El sitio puede usar datos técnicos básicos para funcionar.",
        "Contacto: sqmusic.business@gmail.com",
      ],
    },
    de: {
      title: "Datenschutz",
      updatedAt: "2026-12-10",
      paragraphs: [
        "Wir respektieren deine Privatsphäre. Die Seite kann grundlegende technische Daten für den Betrieb verwenden.",
        "Kontakt: sqmusic.business@gmail.com",
      ],
    },
  },
  terms: {
    en: {
      title: "Terms of Use",
      updatedAt: "2026-12-10",
      paragraphs: [
        "By using this website you agree to the basic terms of use of SQMUSIC.",
        "All content is provided for informational and promotional purposes.",
      ],
    },
    ru: {
      title: "Условия",
      updatedAt: "2026-12-10",
      paragraphs: [
        "Используя сайт, вы соглашаетесь с базовыми условиями использования SQMUSIC.",
        "Контент предоставляется в информационных и промо-целях.",
      ],
    },
    ar: {
      title: "الشروط",
      updatedAt: "2026-12-10",
      paragraphs: [
        "باستخدامك لهذا الموقع فإنك توافق على شروط استخدام SQMUSIC الأساسية.",
        "يُقدَّم المحتوى لأغراض إعلامية وترويجية.",
      ],
    },
    fr: {
      title: "Conditions",
      updatedAt: "2026-12-10",
      paragraphs: [
        "En utilisant ce site, vous acceptez les conditions d’utilisation de base de SQMUSIC.",
        "Le contenu est fourni à des fins d’information et de promotion.",
      ],
    },
    ja: {
      title: "利用規約",
      updatedAt: "2026-12-10",
      paragraphs: [
        "本サイトの利用により、SQMUSICの基本的な利用条件に同意したものとみなされます。",
        "コンテンツは情報・プロモーション目的で提供されます。",
      ],
    },
    es: {
      title: "Términos",
      updatedAt: "2026-12-10",
      paragraphs: [
        "Al usar este sitio aceptas los términos básicos de uso de SQMUSIC.",
        "El contenido se ofrece con fines informativos y promocionales.",
      ],
    },
    de: {
      title: "Nutzungsbedingungen",
      updatedAt: "2026-12-10",
      paragraphs: [
        "Mit der Nutzung dieser Website akzeptierst du die grundlegenden Nutzungsbedingungen von SQMUSIC.",
        "Inhalte dienen Informations- und Werbezwecken.",
      ],
    },
  },
};

export type SitePage = {
  title: string;
  updatedAt: string;
  paragraphs: string[];
};

export type NewsPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string[];
  date: string;
  lang: LangCode;
  pinned?: boolean;
  hidden?: boolean;
};

export function getPage(key: string, lang: LangCode): SitePage {
  const block = pages[key];
  if (!block) {
    return { title: key, updatedAt: "", paragraphs: [""] };
  }
  return block[lang] || block.en;
}

/** ===================== NEWS =====================
 *  Новый пост: скопируй объект { ... } и вставь в нужный язык.
 *  slug = адрес /news/твой-slug
 *  ================================================= */

const newsByLang: Partial<Record<LangCode, NewsPost[]>> = {
  en: [
    {
      id: "1",
      slug: "bmg-partnership",
      title: "BMG expands partnership",
      excerpt: "Anniversary editions and new multimedia projects.",
      body: [
        "First paragraph of the post.",
        "Second paragraph of the post.",
      ],
      date: "2026-08-19",
      lang: "en",
      pinned: false,
      hidden: false,
    },
    {
      id: "2",
      slug: "madrid-live",
      title: "Madrid live spectacle",
      excerpt: "Iconic tracks meet immersive visuals.",
      body: ["Full story text here."],
      date: "2026-07-14",
      lang: "en",
      pinned: false,
      hidden: false,
    },
  ],
  ru: [
    {
      id: "1",
      slug: "bmg-partnership",
      title: "BMG расширяет партнёрство",
      excerpt: "Юбилейные издания и новые мультимедиа-проекты.",
      body: ["Текст поста на русском.", "Второй абзац."],
      date: "2026-08-19",
      lang: "ru",
      pinned: false,
      hidden: false,
    },
    {
      id: "2",
      slug: "madrid-live",
      title: "Live в Мадриде",
      excerpt: "Знаковые треки и иммерсивный визуал.",
      body: ["Текст на русском."],
      date: "2026-07-14",
      lang: "ru",
      pinned: false,
      hidden: false,
    },
  ],
};

export function getNews(lang: LangCode): NewsPost[] {
  const list = newsByLang[lang] || newsByLang.en || [];
  return list.filter((p) => !p.hidden);
}

export function getPost(slug: string, lang: LangCode): NewsPost | null {
  const primary = newsByLang[lang] || [];
  const fallback = newsByLang.en || [];
  const all = [...primary, ...fallback];
  return all.find((p) => p.slug === slug && !p.hidden) || null;
}
