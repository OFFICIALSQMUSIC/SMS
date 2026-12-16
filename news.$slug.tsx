import { useEffect, useMemo, useState } from "react";
import type { Route } from "./+types/news.$slug";
import { Link, useParams } from "react-router";
import { siteMeta, getPost, getNews, type NewsPost } from "../site";
import { fetchPost, fetchNews } from "../content";
import { useI18n } from "../welcome/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: `${siteMeta.name} | News` },
    { name: "description", content: siteMeta.description },
  ];
}

export default function NewsPostPage() {
  const { slug } = useParams();
  const { theme, lp, lang } = useI18n();
  const isDark = theme === "dark";
  const [post, setPost] = useState<NewsPost | null>(() => getPost(slug ?? "", lang));
  const [related, setRelated] = useState<NewsPost[]>([]);

  useEffect(() => {
    fetchPost(slug ?? "", lang).then(setPost);
    fetchNews(lang).then((list) => {
      const others = list.filter((p) => p.slug !== slug);
      setRelated(others.slice(0, 2));
    });
  }, [slug, lang]);

  if (!post) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20 text-center opacity-40">
        Post not found.
        <div className="mt-6">
          <Link to={lp("/news")} className="text-[var(--accent)]">
            ← News
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-16 md:py-20">
      <Link to={lp("/news")} className="text-[12px] text-[var(--accent)] mb-8 inline-block">
        ← All posts
      </Link>
      <h1 className="text-3xl md:text-4xl font-light tracking-tight mb-4">{post.title}</h1>
      <p className={`text-[12px] mb-10 ${isDark ? "text-white/30" : "text-black/35"}`}>
        {post.date}
      </p>
      <div className={`space-y-5 text-[15px] font-light mb-16 ${isDark ? "text-white/50" : "text-black/55"}`}>
        {post.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      {related.length > 0 && (
        <div className="space-y-3">
          {related.map((r) => (
            <Link
              key={r.id}
              to={lp(`/news/${r.slug}`)}
              className={`block rounded-[24px] border p-5 ${
                isDark ? "border-white/10" : "border-[#e8e0d4]"
              }`}
            >
              <div className="font-medium">{r.title}</div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
