import type { Route } from "./+types/home";
import { Link } from "react-router";
import { useI18n } from "../welcome/welcome";
import { siteMeta } from "../site";

export function meta({}: Route.MetaArgs) {
  return [
    { title: `${siteMeta.name} | Official Website` },
    { name: "description", content: siteMeta.description },
  ];
}

export default function Home() {
  const { t, theme, lp } = useI18n();
  const isDark = theme === "dark";

  return (
    <>
      <section className="relative min-h-[82vh] flex items-center px-6">
        <div className="max-w-6xl mx-auto w-full">
          <div className="max-w-3xl">
            <div
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border backdrop-blur mb-8 ${
                isDark ? "border-white/10 bg-white/[0.04]" : "border-[#e8e0d4] bg-[#fffdf9]/80"
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
              <span className="text-[10px] tracking-[0.16em] uppercase opacity-50">{t.official}</span>
            </div>

            <h1 className="text-[clamp(2.6rem,7.5vw,5.2rem)] font-semibold tracking-[-0.04em] leading-[0.92] mb-6">
              {t.heroTitle1}
              <span className="block opacity-30 font-light">{t.heroTitle2}</span>
            </h1>

            <p className="text-base md:text-lg opacity-40 font-light max-w-md leading-relaxed mb-10">
              {t.heroText}
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                to={lp("/music")}
                className={`px-7 py-3 rounded-full text-[11px] tracking-[0.14em] uppercase font-medium transition ${
                  isDark ? "bg-white text-black hover:bg-white/90" : "bg-[#1a1814] text-[#f7f4ef] hover:bg-black"
                }`}
              >
                {t.listen}
              </Link>
              <Link
                to={lp("/live")}
                className={`px-7 py-3 rounded-full border text-[11px] tracking-[0.14em] uppercase transition ${
                  isDark
                    ? "border-white/15 bg-white/[0.03] text-white/70 hover:bg-white/10"
                    : "border-[#e0d8cc] bg-[#fffdf9]/70 text-[#1a1814]/60 hover:bg-[#fffdf9]"
                }`}
              >
                {t.live}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { k: "50+", v: t.years },
            { k: "85M", v: t.records },
            { k: "∞", v: t.scale },
            { k: "AI", v: t.frontiers },
          ].map((item) => (
            <div
              key={item.v}
              className={`rounded-[28px] border backdrop-blur-xl px-5 py-5 md:py-6 ${
                isDark
                  ? "border-white/[0.07] bg-white/[0.03]"
                  : "border-[#e8e0d4] bg-[#fffdf9]/80 shadow-[0_4px_20px_rgba(40,30,10,0.03)]"
              }`}
            >
              <div className="text-2xl md:text-3xl font-light tracking-tight mb-1">{item.k}</div>
              <div className="text-[10px] tracking-[0.12em] uppercase opacity-30">{item.v}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-light tracking-tight">{t.recent}</h2>
            <Link
              to={lp("/news")}
              className="text-[11px] tracking-[0.14em] uppercase opacity-30 hover:opacity-60 transition"
            >
              {t.all} →
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                slug: "bmg",
                title: "BMG expands partnership",
                excerpt: "Anniversary editions and new multimedia projects.",
                date: "Sep 19",
              },
              {
                slug: "madrid",
                title: "Madrid live spectacle",
                excerpt: "Iconic tracks meet immersive visuals.",
                date: "Jul 14",
              },
            ].map((item) => (
              <Link
                key={item.slug}
                to={lp(`/news/${item.slug}`)}
                className={`group rounded-[28px] border backdrop-blur-xl p-6 md:p-8 transition-all duration-500 hover:-translate-y-0.5 ${
                  isDark
                    ? "border-white/[0.07] bg-white/[0.03] hover:bg-white/[0.05]"
                    : "border-[#e8e0d4] bg-[#fffdf9]/80 hover:bg-[#fffdf9] shadow-[0_4px_24px_rgba(40,30,10,0.04)]"
                }`}
              >
                <div className="text-[10px] tracking-[0.14em] uppercase opacity-25 mb-3">{item.date}</div>
                <h3 className="text-lg md:text-xl font-medium tracking-tight mb-2">{item.title}</h3>
                <p className="text-[14px] opacity-35 font-light leading-relaxed">{item.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 pb-24">
        <div className="max-w-6xl mx-auto">
          <div
            className={`rounded-[40px] border backdrop-blur-xl p-10 md:p-16 text-center ${
              isDark
                ? "border-white/[0.07] bg-white/[0.02]"
                : "border-[#e8e0d4] bg-[#fffdf9]/70 shadow-[0_4px_30px_rgba(40,30,10,0.03)]"
            }`}
          >
            <p className="text-[clamp(1.3rem,3.2vw,2rem)] font-light tracking-tight opacity-70 leading-snug max-w-2xl mx-auto">
              {t.statement1}
              <span className="opacity-40"> {t.statement2}</span>
            </p>
            <Link
              to={lp("/biography")}
              className="inline-flex mt-8 text-[11px] tracking-[0.16em] uppercase opacity-35 hover:opacity-60 transition"
            >
              {t.story} →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
