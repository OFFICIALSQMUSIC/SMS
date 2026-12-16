import { useMemo, useState } from "react";
import type { Route } from "./+types/news";
import { Link } from "react-router";
import { siteMeta, getNews } from "../site";
import { PageWithStickers } from "../welcome/Stickers";

export function meta({}: Route.MetaArgs) {
  return [
    { title: siteMeta.name + " | News" },
    { name: "description", content: siteMeta.description },
  ];
}

export default function News() {
  const [q, setQ] = useState("");
  const items = getNews("en");

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    let list = [...items];
    if (query) {
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          (p.excerpt || "").toLowerCase().includes(query)
      );
    }
    list.sort((a, b) => +new Date(b.date) - +new Date(a.date));
    return list;
  }, [items, q]);

  return (
    <PageWithStickers section="news">
      <div className="flex items-end justify-between gap-4 mb-8">
        <h1 className="text-3xl font-light tracking-tight">News</h1>
        <span className="text-[12px] opacity-30">{filtered.length}</span>
      </div>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search..."
        className="sq-input mb-8"
      />
      <div className="space-y-4">
        {filtered.map((post) => (
          <Link
            key={post.id + "-" + post.slug}
            to={"/news/" + post.slug}
            className="sq-card block p-6"
          >
            <div className="text-[11px] opacity-30 mb-2">{post.date}</div>
            <h2 className="text-lg font-medium mb-2">{post.title}</h2>
            <p className="text-[14px] opacity-40">{post.excerpt}</p>
          </Link>
        ))}
      </div>
    </PageWithStickers>
  );
}
