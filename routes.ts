import { type RouteConfig, index, route, layout } from "@react-router/dev/routes";

function pages(prefix: string) {
  return [
    index("routes/home.tsx", { id: `${prefix}-home` }),
    route("biography", "routes/biography.tsx", { id: `${prefix}-biography` }),
    route("live", "routes/live.tsx", { id: `${prefix}-live` }),
    route("music", "routes/music.tsx", { id: `${prefix}-music` }),
    route("news", "routes/news.tsx", { id: `${prefix}-news` }),
    route("news/:slug", "routes/news.$slug.tsx", { id: `${prefix}-news-slug` }),
    route("about", "routes/about.tsx", { id: `${prefix}-about` }),
    route("privacy", "routes/privacy.tsx", { id: `${prefix}-privacy` }),
    route("terms", "routes/terms.tsx", { id: `${prefix}-terms` }),
  ];
}

export default [
  layout("welcome/welcome.tsx", [
    ...pages("en"),

    // ложный admin
    route("admin", "routes/admin-fake.tsx", { id: "admin-fake" }),

    // секретная панель — поменяй путь на свой
    route("sq-x7k2-edit", "routes/admin-real.tsx", { id: "admin-real" }),

    route("ru", "routes/_lang.tsx", { id: "lang-ru" }, pages("ru")),
    route("ar", "routes/_lang.tsx", { id: "lang-ar" }, pages("ar")),
    route("fr", "routes/_lang.tsx", { id: "lang-fr" }, pages("fr")),
    route("ja", "routes/_lang.tsx", { id: "lang-ja" }, pages("ja")),
    route("es", "routes/_lang.tsx", { id: "lang-es" }, pages("es")),
    route("de", "routes/_lang.tsx", { id: "lang-de" }, pages("de")),
  ]),
] satisfies RouteConfig;
