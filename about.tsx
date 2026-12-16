import type { Route } from "./+types/about";
import { siteMeta, getPage } from "../site";
import { PageWithStickers } from "../welcome/Stickers";

export function meta({}: Route.MetaArgs) {
  return [
    { title: siteMeta.name + " | About" },
    { name: "description", content: siteMeta.description },
  ];
}

export default function About() {
  const page = getPage("about", "en");

  return (
    <PageWithStickers section="about">
      <h1 className="text-3xl font-light mb-2">{page.title}</h1>
      {page.updatedAt ? (
        <p className="text-xs opacity-30 mb-8">{page.updatedAt}</p>
      ) : null}
      <div className="space-y-4 text-sm leading-relaxed opacity-80">
        {page.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </PageWithStickers>
  );
}
