import { Link, Outlet, useLocation, useNavigate } from "react-router";
import { useState, useEffect, createContext, useContext } from "react";

export type Lang = "en" | "ru" | "ar" | "fr" | "ja" | "es" | "de";
type Theme = "dark" | "light";

export const LANGS: Lang[] = ["en", "ru", "ar", "fr", "ja", "es", "de"];

const dict = {
  en: {
    brand: "SQMUSIC",
    biography: "Biography",
    music: "Music",
    live: "Live",
    news: "News",
    about: "About",
    privacy: "Privacy",
    terms: "Terms",
    explore: "Explore",
    connect: "Connect",
    contact: "Contact",
    listen: "Listen",
    story: "The story",
    recent: "Recent",
    all: "All",
    official: "Official presence",
    heroTitle1: "Sound beyond",
    heroTitle2: "the ordinary",
    heroText: "Electronic music, immersive experiences and a culture of the future.",
    statement1: "Technology is not the opposite of emotion.",
    statement2: "It is a language for it.",
    years: "Years of sound",
    records: "Records sold",
    scale: "Live scale",
    frontiers: "New frontiers",
    footerTag: "Sound. Technology. Culture.",
  },
  ru: {
    brand: "SQMUSIC",
    biography: "Биография",
    music: "Музыка",
    live: "Концерты",
    news: "Новости",
    about: "О нас",
    privacy: "Конфиденциальность",
    terms: "Условия",
    explore: "Разделы",
    connect: "Связь",
    contact: "Контакты",
    listen: "Слушать",
    story: "История",
    recent: "Недавнее",
    all: "Все",
    official: "Официальный сайт",
    heroTitle1: "Звук за пределами",
    heroTitle2: "обычного",
    heroText: "Электронная музыка, иммерсивные шоу и культура будущего.",
    statement1: "Технологии — не враг эмоций.",
    statement2: "Это их язык.",
    years: "Лет звука",
    records: "Пластинок",
    scale: "Масштаб live",
    frontiers: "Новые рубежи",
    footerTag: "Звук. Технологии. Культура.",
  },
  ar: {
    brand: "SQMUSIC",
    biography: "السيرة",
    music: "الموسيقى",
    live: "الحفلات",
    news: "الأخبار",
    about: "من نحن",
    privacy: "الخصوصية",
    terms: "الشروط",
    explore: "استكشف",
    connect: "تواصل",
    contact: "اتصل",
    listen: "استمع",
    story: "القصة",
    recent: "الأحدث",
    all: "الكل",
    official: "الحضور الرسمي",
    heroTitle1: "صوت يتجاوز",
    heroTitle2: "المألوف",
    heroText: "موسيقى إلكترونية وتجارب غامرة وثقافة المستقبل.",
    statement1: "التكنولوجيا ليست نقيض المشاعر.",
    statement2: "إنها لغة لها.",
    years: "سنوات من الصوت",
    records: "تسجيلات مباعة",
    scale: "حجم العروض",
    frontiers: "آفاق جديدة",
    footerTag: "صوت. تقنية. ثقافة.",
  },
  fr: {
    brand: "SQMUSIC",
    biography: "Biographie",
    music: "Musique",
    live: "Live",
    news: "Actus",
    about: "À propos",
    privacy: "Confidentialité",
    terms: "Conditions",
    explore: "Explorer",
    connect: "Réseaux",
    contact: "Contact",
    listen: "Écouter",
    story: "L'histoire",
    recent: "Récent",
    all: "Tout",
    official: "Site officiel",
    heroTitle1: "Un son au-delà",
    heroTitle2: "de l'ordinaire",
    heroText: "Musique électronique, expériences immersives et culture du futur.",
    statement1: "La technologie n'est pas l'opposé de l'émotion.",
    statement2: "C'est un langage pour elle.",
    years: "Années de son",
    records: "Disques vendus",
    scale: "Échelle live",
    frontiers: "Nouvelles frontières",
    footerTag: "Son. Technologie. Culture.",
  },
  ja: {
    brand: "SQMUSIC",
    biography: "バイオグラフィ",
    music: "ミュージック",
    live: "ライブ",
    news: "ニュース",
    about: "について",
    privacy: "プライバシー",
    terms: "利用規約",
    explore: "探索",
    connect: "つながる",
    contact: "連絡",
    listen: "聴く",
    story: "ストーリー",
    recent: "最新",
    all: "すべて",
    official: "公式サイト",
    heroTitle1: "日常を超える",
    heroTitle2: "サウンド",
    heroText: "エレクトロニックミュージック、没入型体験、未来のカルチャー。",
    statement1: "テクノロジーは感情の対極ではない。",
    statement2: "それは感情の言語だ。",
    years: "サウンドの年数",
    records: "セールス",
    scale: "ライブ規模",
    frontiers: "新しい地平",
    footerTag: "サウンド。テクノロジー。文化。",
  },
  es: {
    brand: "SQMUSIC",
    biography: "Biografía",
    music: "Música",
    live: "En vivo",
    news: "Noticias",
    about: "Acerca de",
    privacy: "Privacidad",
    terms: "Términos",
    explore: "Explorar",
    connect: "Conectar",
    contact: "Contacto",
    listen: "Escuchar",
    story: "La historia",
    recent: "Reciente",
    all: "Todo",
    official: "Sitio oficial",
    heroTitle1: "Sonido más allá",
    heroTitle2: "de lo ordinario",
    heroText: "Música electrónica, experiencias inmersivas y cultura del futuro.",
    statement1: "La tecnología no es lo opuesto a la emoción.",
    statement2: "Es un lenguaje para ella.",
    years: "Años de sonido",
    records: "Discos vendidos",
    scale: "Escala en vivo",
    frontiers: "Nuevas fronteras",
    footerTag: "Sonido. Tecnología. Cultura.",
  },
  de: {
    brand: "SQMUSIC",
    biography: "Biografie",
    music: "Musik",
    live: "Live",
    news: "News",
    about: "Über uns",
    privacy: "Datenschutz",
    terms: "AGB",
    explore: "Entdecken",
    connect: "Connect",
    contact: "Kontakt",
    listen: "Hören",
    story: "Die Geschichte",
    recent: "Aktuell",
    all: "Alle",
    official: "Offizielle Seite",
    heroTitle1: "Klang jenseits",
    heroTitle2: "des Gewöhnlichen",
    heroText: "Elektronische Musik, immersive Erlebnisse und Kultur der Zukunft.",
    statement1: "Technologie ist nicht das Gegenteil von Emotion.",
    statement2: "Sie ist ihre Sprache.",
    years: "Jahre Klang",
    records: "Verkaufte Platten",
    scale: "Live-Maßstab",
    frontiers: "Neue Grenzen",
    footerTag: "Klang. Technologie. Kultur.",
  },
} as const;

type Dict = (typeof dict)[Lang];

const I18nCtx = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Dict;
  theme: Theme;
  setTheme: (t: Theme) => void;
  lp: (path: string) => string;
} | null>(null);

export function useI18n() {
  const ctx = useContext(I18nCtx);
  if (!ctx) throw new Error("useI18n");
  return ctx;
}

export function detectLang(pathname: string): Lang {
  const seg = pathname.split("/").filter(Boolean)[0];
  if (LANGS.includes(seg as Lang)) return seg as Lang;
  return "en";
}

export function stripLang(pathname: string) {
  const parts = pathname.split("/").filter(Boolean);
  if (LANGS.includes(parts[0] as Lang)) parts.shift();
  const rest = parts.join("/");
  return rest ? `/${rest}` : "/";
}

export function withLang(path: string, lang: Lang) {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (lang === "en") return clean === "" ? "/" : clean;
  if (clean === "/") return `/${lang}`;
  return `/${lang}${clean}`;
}

function loadTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  const v = localStorage.getItem("sq-theme");
  return v === "light" || v === "dark" ? v : "dark";
}

export default function Welcome() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setThemeState] = useState<Theme>("dark");
  const [hydrated, setHydrated] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const lang = detectLang(location.pathname);
  const t = dict[lang];
  const isDark = theme === "dark";
  const lp = (path: string) => withLang(path, lang);
  const pathNoLang = stripLang(location.pathname);

  useEffect(() => {
    setThemeState(loadTheme());
    setHydrated(true);
  }, []);

  useEffect(() => {
    localStorage.setItem("sq-lang", lang);
  }, [lang]);

  const setLang = (next: Lang) => {
    navigate(withLang(pathNoLang, next));
    setMenuOpen(false);
  };

  const setTheme = (th: Theme) => {
    setThemeState(th);
    localStorage.setItem("sq-theme", th);
  };

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const nav = [
    { label: t.biography, to: lp("/biography") },
    { label: t.music, to: lp("/music") },
    { label: t.live, to: lp("/live") },
    { label: t.news, to: lp("/news") },
  ];

  if (!hydrated) {
    return <div className="min-h-screen bg-[#12141a]" />;
  }

  return (
    <I18nCtx.Provider value={{ lang, setLang, t, theme, setTheme, lp }}>
      <div
        dir={lang === "ar" ? "rtl" : "ltr"}
        className={`min-h-screen flex flex-col antialiased transition-colors duration-500 ${
          isDark
            ? "bg-[#12141a] text-[#f2f3f7] selection:bg-[var(--accent-soft)]"
            : "bg-[#ebe6de] text-[#1c1915] selection:bg-[var(--accent-soft)]"
        }`}
      >
        {isDark && (
          <div className="pointer-events-none fixed inset-0 overflow-hidden">
            <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-[radial-gradient(ellipse,rgba(225,29,72,0.07),transparent_70%)]" />
            <div className="absolute bottom-0 right-0 w-[600px] h-[400px] rounded-full bg-[radial-gradient(ellipse,rgba(100,120,180,0.05),transparent_70%)]" />
          </div>
        )}

        <header className="fixed top-0 left-0 right-0 z-[70] px-4 pt-4 md:px-6">
          <div className="mx-auto max-w-6xl">
            <div
              className={`flex h-14 md:h-[60px] items-center justify-between rounded-full px-5 md:px-6 border transition-all duration-500 ${
                isDark
                  ? scrolled
                    ? "bg-[#1a1d26]/95 border-white/10 backdrop-blur-2xl shadow-[0_8px_40px_rgba(0,0,0,0.35)]"
                    : "bg-[#1a1d26]/80 border-white/[0.08] backdrop-blur-xl"
                  : scrolled
                    ? "bg-[#f5f1ea]/95 border-[rgba(40,30,15,0.1)] backdrop-blur-2xl shadow-[0_8px_32px_rgba(40,30,10,0.08)]"
                    : "bg-[#f5f1ea]/85 border-[rgba(40,30,15,0.08)] backdrop-blur-xl"
              }`}
            >
              <Link
                to={lp("/")}
                className="text-[13px] md:text-[14px] font-medium tracking-[0.22em] uppercase opacity-90 hover:opacity-100 transition"
              >
                {t.brand}
              </Link>

              <nav className="hidden md:flex items-center gap-0.5">
                {nav.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`px-4 py-2 rounded-full text-[11px] tracking-[0.14em] uppercase transition-all duration-300 ${
                      pathNoLang === stripLang(item.to)
                        ? "bg-[var(--accent)] text-white"
                        : isDark
                          ? "text-white/40 hover:text-white hover:bg-white/5"
                          : "text-[#1c1915]/40 hover:text-[#1c1915] hover:bg-black/[0.04]"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="flex items-center gap-1.5">
                <div
                  className={`hidden md:flex items-center rounded-full border text-[10px] tracking-wider uppercase overflow-x-auto max-w-[220px] ${
                    isDark ? "border-white/10" : "border-[rgba(40,30,15,0.12)]"
                  }`}
                >
                  {LANGS.map((l) => (
                    <Link
                      key={l}
                      to={withLang(pathNoLang, l)}
                      className={`px-2 py-1.5 transition shrink-0 ${
                        lang === l
                          ? "bg-[var(--accent)] text-white"
                          : isDark
                            ? "text-white/35 hover:text-white/70"
                            : "text-[#1c1915]/35 hover:text-[#1c1915]/70"
                      }`}
                    >
                      {l}
                    </Link>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setTheme(isDark ? "light" : "dark")}
                  className={`w-9 h-9 rounded-full border flex items-center justify-center text-sm transition ${
                    isDark
                      ? "border-white/10 bg-white/5 text-white/60 hover:text-white"
                      : "border-[rgba(40,30,15,0.12)] bg-[#f5f1ea] text-[#1c1915]/50 hover:text-[#1c1915]"
                  }`}
                  aria-label="Theme"
                >
                  {isDark ? "☀" : "☾"}
                </button>

                <button
                  type="button"
                  onClick={() => setMenuOpen((v) => !v)}
                  className={`md:hidden w-9 h-9 rounded-full border flex items-center justify-center ${
                    isDark
                      ? "border-white/10 bg-white/5"
                      : "border-[rgba(40,30,15,0.12)] bg-[#f5f1ea]"
                  }`}
                  aria-label="Menu"
                >
                  <div className="space-y-[5px]">
                    <div className={`w-3.5 h-px ${isDark ? "bg-white/80" : "bg-[#1c1915]/70"}`} />
                    <div className={`w-3.5 h-px ${isDark ? "bg-white/80" : "bg-[#1c1915]/70"}`} />
                  </div>
                </button>
              </div>
            </div>

            <div
              className={`md:hidden mt-2 overflow-hidden transition-all duration-300 ease-out ${
                menuOpen ? "max-h-[28rem] opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <div
                className={`rounded-[28px] border backdrop-blur-2xl px-2 py-2 relative z-[70] ${
                  isDark
                    ? "bg-[#1a1d26]/95 border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
                    : "bg-[#f5f1ea]/95 border-[rgba(40,30,15,0.1)] shadow-[0_12px_40px_rgba(40,30,10,0.1)]"
                }`}
              >
                {nav.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    className={`block px-4 py-3.5 rounded-2xl text-[13px] tracking-[0.12em] uppercase transition ${
                      pathNoLang === stripLang(item.to)
                        ? "bg-[var(--accent)] text-white"
                        : isDark
                          ? "text-white/50 hover:bg-white/5 hover:text-white"
                          : "text-[#1c1915]/50 hover:bg-black/[0.04] hover:text-[#1c1915]"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}

                <div className={`my-1 mx-3 h-px ${isDark ? "bg-white/10" : "bg-[rgba(40,30,15,0.1)]"}`} />

                <div className="flex flex-wrap gap-1 px-2 pb-1">
                  {LANGS.map((l) => (
                    <Link
                      key={l}
                      to={withLang(pathNoLang, l)}
                      onClick={() => setMenuOpen(false)}
                      className={`px-3 py-2 rounded-2xl text-[11px] uppercase tracking-wider transition ${
                        lang === l
                          ? "bg-[var(--accent)] text-white"
                          : isDark
                            ? "text-white/35 hover:bg-white/5"
                            : "text-[#1c1915]/35 hover:bg-black/[0.04]"
                      }`}
                    >
                      {l}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </header>

        {menuOpen && (
          <div
            className="fixed inset-0 z-[60] md:hidden bg-black/50 backdrop-blur-[2px]"
            onClick={() => setMenuOpen(false)}
          />
        )}

        <main className="flex-1 pt-24 md:pt-28 relative z-0 min-h-[70vh]">
          <Outlet />
        </main>

        <footer
          className={`mt-auto border-t ${
            isDark ? "border-white/[0.06]" : "border-[rgba(40,30,15,0.08)]"
          }`}
        >
          <div className="max-w-6xl mx-auto px-6 py-14 md:py-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
              <div className="col-span-2 md:col-span-1">
                <div className="text-[12px] tracking-[0.18em] uppercase opacity-70 mb-3">{t.brand}</div>
                <p className="text-[13px] opacity-35 leading-relaxed max-w-[200px] font-light">
                  {t.footerTag}
                </p>
              </div>
              <div>
                <div className="text-[10px] tracking-[0.16em] uppercase opacity-35 mb-4">{t.explore}</div>
                <ul className="space-y-2.5 text-[13px] opacity-45">
                  {nav.map((item) => (
                    <li key={item.to}>
                      <Link to={item.to} className="hover:opacity-80 transition">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="text-[10px] tracking-[0.16em] uppercase opacity-35 mb-4">{t.about}</div>
                <ul className="space-y-2.5 text-[13px] opacity-45">
                  <li>
                    <Link to={lp("/about")} className="hover:opacity-80 transition">
                      {t.about}
                    </Link>
                  </li>
                  <li>
                    <Link to={lp("/privacy")} className="hover:opacity-80 transition">
                      {t.privacy}
                    </Link>
                  </li>
                  <li>
                    <Link to={lp("/terms")} className="hover:opacity-80 transition">
                      {t.terms}
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <div className="text-[10px] tracking-[0.16em] uppercase opacity-35 mb-4">{t.connect}</div>
                <ul className="space-y-2.5 text-[13px] opacity-45">
                  <li>
                    <a href="#" className="hover:opacity-80 transition">
                      Instagram
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:opacity-80 transition">
                      YouTube
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:opacity-80 transition">
                      X
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div
              className={`mt-12 pt-6 border-t text-[11px] opacity-25 ${
                isDark ? "border-white/5" : "border-[rgba(40,30,15,0.08)]"
              }`}
            >
              © {new Date().getFullYear()} SQMUSIC
            </div>
          </div>
        </footer>
      </div>
    </I18nCtx.Provider>
  );
}
