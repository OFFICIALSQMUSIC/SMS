import type { Route } from "./+types/terms";
import { siteMeta, getPage } from "../site";
import { PageWithStickers } from "../welcome/Stickers";

export function meta({}: Route.MetaArgs) {
  return [
    { title: siteMeta.name + " | Terms" },
    { name: "description", content: siteMeta.description },
  ];
}

export default function Terms() {
  const page = getPage("terms", "en");

  return (
    <PageWithStickers section="terms">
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
