import {
  listDocuments,
  COL_PAGES,
  COL_NEWS,
  qEqual,
  qOrderDesc,
  qLimit,
} from "./appwrite";
import {
  getPage as staticPage,
  getNews as staticNews,
  getPost as staticPost,
  type LangCode,
  type SitePage,
  type NewsPost,
} from "./site";

function asStringArray(v: unknown): string[] {
  if (Array.isArray(v)) return v.map(String);
  if (typeof v === "string" && v.trim()) {
    return v
      .split(/\n\n+/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

function docsOf(list: { documents?: unknown[]; rows?: unknown[] } | null) {
  if (!list) return [] as Record<string, unknown>[];
  return (list.documents ?? list.rows ?? []) as Record<string, unknown>[];
}

function latestDoc(docs: Record<string, unknown>[]) {
  if (!docs.length) return null;
  return [...docs].sort((a, b) => {
    const ta = String(a.$updatedAt || a.updatedAt || "");
    const tb = String(b.$updatedAt || b.updatedAt || "");
    return tb.localeCompare(ta);
  })[0];
}

export async function fetchPage(key: string, lang: LangCode): Promise<SitePage> {
  try {
    const list = await listDocuments(COL_PAGES, [qLimit(50)]);
    const docs = docsOf(list);
    const match = docs.filter(
      (d) => String(d.key) === key && String(d.lang) === lang
    );
    const doc =
      latestDoc(match) ||
      latestDoc(docs.filter((d) => String(d.key) === key));
    if (!doc) return staticPage(key, lang);
    return {
      title: String(doc.title || key),
      updatedAt: String(doc.updatedAt || ""),
      paragraphs: asStringArray(doc.paragraphs ?? doc.body),
    };
  } catch (e) {
    console.error("fetchPage", e);
    return staticPage(key, lang);
  }
}

export async function fetchNews(lang: LangCode): Promise<NewsPost[]> {
  try {
    const list = await listDocuments(COL_NEWS, [qLimit(100)]);
    let docs = docsOf(list);
    docs = docs.filter((d) => !d.lang || String(d.lang) === lang);
    if (!docs.length) return staticNews(lang);
    return docs
      .filter((d) => d.hidden !== true && String(d.hidden) !== "1")
      .map((doc) => ({
        id: String(doc.$id),
        slug: String(doc.slug || doc.$id),
        title: String(doc.title || ""),
        excerpt: String(doc.excerpt || ""),
        body: asStringArray(doc.body),
        date: String(doc.date || ""),
        lang,
        hidden: doc.hidden === true || String(doc.hidden) === "1",
        pinned: doc.pinned === true,
      }));
  } catch (e) {
    console.error("fetchNews", e);
    return staticNews(lang);
  }
}

export async function fetchPost(
  slug: string,
  lang: LangCode
): Promise<NewsPost | null> {
  try {
    const list = await listDocuments(COL_NEWS, [qLimit(100)]);
    const docs = docsOf(list);
    const doc =
      docs.find(
        (d) =>
          String(d.slug) === slug && (!d.lang || String(d.lang) === lang)
      ) || docs.find((d) => String(d.slug) === slug);
    if (!doc || doc.hidden === true || String(doc.hidden) === "1") {
      return staticPost(slug, lang);
    }
    return {
      id: String(doc.$id),
      slug: String(doc.slug),
      title: String(doc.title),
      excerpt: String(doc.excerpt || ""),
      body: asStringArray(doc.body),
      date: String(doc.date || ""),
      lang,
    };
  } catch (e) {
    console.error("fetchPost", e);
    return staticPost(slug, lang);
  }
}

export async function fetchPageAdmin(key: string, lang: LangCode) {
  try {
    const list = await listDocuments(COL_PAGES, [qLimit(50)]);
    console.log("pages raw", list);
    const docs = docsOf(list);
    const match = docs.filter(
      (d) => String(d.key) === key && String(d.lang) === lang
    );
    const doc =
      latestDoc(match) ||
      latestDoc(docs.filter((d) => String(d.key) === key));
    if (!doc) {
      return { $id: null as string | null, page: staticPage(key, lang) };
    }
    return {
      $id: String(doc.$id),
      page: {
        title: String(doc.title),
        updatedAt: String(doc.updatedAt || ""),
        paragraphs: asStringArray(doc.paragraphs ?? doc.body),
      },
    };
  } catch (e) {
    console.error("fetchPageAdmin", e);
    return { $id: null as string | null, page: staticPage(key, lang) };
  }
}

export async function fetchNewsAdmin(lang: LangCode) {
  try {
    const list = await listDocuments(COL_NEWS, [qLimit(100)]);
    return docsOf(list)
      .filter((d) => !d.lang || String(d.lang) === lang)
      .map((doc) => ({
        $id: String(doc.$id),
        id: String(doc.$id),
        slug: String(doc.slug || ""),
        title: String(doc.title || ""),
        excerpt: String(doc.excerpt || ""),
        body: asStringArray(doc.body),
        date: String(doc.date || ""),
        hidden: doc.hidden === true || String(doc.hidden) === "1",
        lang,
      }));
  } catch {
    return [];
  }
}
