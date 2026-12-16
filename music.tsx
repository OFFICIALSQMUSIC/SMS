import type { Route } from "./+types/music";
import { siteMeta, getPage } from "../site";
import { PageWithStickers } from "../welcome/Stickers";

export function meta({}: Route.MetaArgs) {
  return [
    { title: siteMeta.name + " | Music" },
    { name: "description", content: siteMeta.description },
  ];
}

export default function Music() {
  const page = getPage("music", "en");

  return (
    <PageWithStickers section="music">
      <h1 className="text-3xl font-light mb-2">{page.title}</h1>
      <div className="space-y-3 text-sm opacity-80 mb-8">
        {page.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <a
        href={siteMeta.spotifyArtist}
        target="_blank"
        rel="noreferrer"
        className="sq-btn inline-flex items-center gap-2 mb-8"
      >
        Open on Spotify
      </a>
      <div className="sq-card overflow-hidden p-0">
        <iframe
          title="SQMUSIC on Spotify"
          style={{ borderRadius: 24, display: "block" }}
          src="https://open.spotify.com/embed/artist/3LzCBWyTpveD4qpCfdk3T1?utm_source=generator&theme=0"
          width="100%"
          height="352"
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        />
      </div>
    </PageWithStickers>
  );
}
