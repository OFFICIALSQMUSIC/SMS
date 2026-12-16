import type { ReactNode } from "react";

export type Section =
  | "about"
  | "biography"
  | "music"
  | "live"
  | "news"
  | "privacy"
  | "terms";

/**
 * Файлы в public/ — имена как здесь.
 * Сейчас about = sticker-about.png (уже у тебя).
 * Остальные добавь в public/ с теми же именами
 * или временно поставь placehold для пустых.
 */
const MAIN: Record<Section, string> = {
  about: "/sticker-about.png",
  biography: "/sticker-biography.png",
  music: "/sticker-music.png",
  live: "/sticker-live.png",
  news: "/sticker-news.png",
  privacy: "/sticker-privacy.png",
  terms: "/sticker-terms.png",
};

export function PageWithStickers({
  section,
  children,
}: {
  section: Section;
  children: ReactNode;
}) {
  const src = MAIN[section];

  return (
    <div className="relative max-w-2xl mx-auto px-6 py-16">
      <div className="mb-5 flex justify-center sm:justify-end">
        <img
          src={src}
          alt=""
          width={96}
          height={96}
          draggable={false}
          className="sq-sticker sq-sticker-float rounded-2xl"
          style={{ width: 96, height: 96, objectFit: "contain" }}
          onError={(e) => {
            const el = e.target as HTMLImageElement;
            el.style.display = "none";
          }}
        />
      </div>
      <div>{children}</div>
    </div>
  );
}
