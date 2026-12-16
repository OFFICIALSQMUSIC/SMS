import { useEffect, useState } from "react";
import {
  createDocument,
  updateDocument,
  deleteDocument,
  COL_PAGES,
  COL_NEWS,
  uniqueId,
} from "../appwrite";
import { fetchPageAdmin, fetchNewsAdmin } from "../content";
import { siteMeta, type LangCode } from "../site";

export function meta() {
  return [
    { title: siteMeta.name + " | Editor" },
    { name: "robots", content: "noindex, nofollow" },
  ];
}

const DEFAULT_EMAIL = "nenejej28@gmail.com";
const DEFAULT_PASSWORD = "sq-edit-2026";
const LS_KEY = "sq_admin_auth_v1";

const LANGS: LangCode[] = ["en", "ru", "ar", "fr", "ja", "es", "de"];
const PAGE_KEYS = ["about", "biography", "live", "music", "privacy", "terms"] as const;

type Creds = { email: string; password: string };

function loadCreds(): Creds {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      const j = JSON.parse(raw) as Creds;
      if (j.email && j.password) return j;
    }
  } catch {
    /* */
  }
  return { email: DEFAULT_EMAIL, password: DEFAULT_PASSWORD };
}

function saveCreds(c: Creds) {
  localStorage.setItem(LS_KEY, JSON.stringify(c));
}

function cx(on: boolean, a: string, b: string) {
  return on ? a : b;
}

export default function AdminReal() {
  const [ok, setOk] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const [tab, setTab] = useState<"pages" | "news" | "login">("pages");
  const [lang, setLang] = useState<LangCode>("en");
  const [pageKey, setPageKey] = useState<(typeof PAGE_KEYS)[number]>("about");
  const [docId, setDocId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [paragraphsText, setParagraphsText] = useState("");

  const [posts, setPosts] = useState<
    { $id: string; title: string; slug: string; date: string; hidden: boolean }[]
  >([]);
  const [nTitle, setNTitle] = useState("");
  const [nSlug, setNSlug] = useState("");
  const [nExcerpt, setNExcerpt] = useState("");
  const [nBody, setNBody] = useState("");
  const [nDate, setNDate] = useState(new Date().toISOString().slice(0, 10));

  const [curPassword, setCurPassword] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");

  useEffect(() => {
    if (sessionStorage.getItem("sq_admin_ok") === "1") setOk(true);
  }, []);

  const loadPage = async () => {
    const res = await fetchPageAdmin(pageKey, lang);
    setDocId(res.$id);
    setTitle(res.page.title);
    setParagraphsText(res.page.paragraphs.join("\n\n"));
  };

  const loadNews = async () => {
    setPosts(await fetchNewsAdmin(lang));
  };

  useEffect(() => {
    if (!ok) return;
    if (tab === "pages") loadPage();
    if (tab === "news") loadNews();
  }, [ok, lang, pageKey, tab]);

  const login = () => {
    const c = loadCreds();
    if (
      email.trim().toLowerCase() === c.email.toLowerCase() &&
      password === c.password
    ) {
      sessionStorage.setItem("sq_admin_ok", "1");
      setOk(true);
      setMsg("");
    } else {
      setMsg("Wrong email or password");
    }
  };

  const logout = () => {
    sessionStorage.removeItem("sq_admin_ok");
    setOk(false);
  };

  const changeLogin = () => {
    const c = loadCreds();
    if (curPassword !== c.password) {
      setMsg("Current password wrong");
      return;
    }
    if (!newEmail.includes("@")) {
      setMsg("Need valid email");
      return;
    }
    if (newPassword.length < 6) {
      setMsg("Password min 6");
      return;
    }
    saveCreds({ email: newEmail.trim(), password: newPassword });
    setMsg("Login updated");
    setCurPassword("");
    setNewEmail("");
    setNewPassword("");
  };

  const savePage = async () => {
    setBusy(true);
    setMsg("");
    try {
      const paragraphs = paragraphsText
        .split(/\n\n+/)
        .map((s) => s.trim())
        .filter(Boolean);

      const data = {
        key: pageKey,
        lang: lang,
        title: title,
        updatedAt: new Date().toISOString().slice(0, 10),
        paragraphs: paragraphs,
      };

      if (docId) {
        await updateDocument(COL_PAGES, docId, data);
      } else {
        const created = (await createDocument(COL_PAGES, uniqueId(), data)) as {
          $id: string;
        };
        setDocId(created.$id);
      }

      const res = await fetchPageAdmin(pageKey, lang);
      setDocId(res.$id);
      setTitle(res.page.title);
      setParagraphsText(res.page.paragraphs.join("\n\n"));
      setMsg("Saved OK");
    } catch (e: unknown) {
      setMsg(e instanceof Error ? e.message : "Save failed");
    } finally {
      setBusy(false);
    }
  };

  const addPost = async () => {
    setBusy(true);
    setMsg("");
    try {
      const slug =
        nSlug.trim() ||
        nTitle
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "") ||
        "post-" + Date.now();

      const bodyArr = nBody
        .split(/\n\n+/)
        .map((s) => s.trim())
        .filter(Boolean);

      await createDocument(COL_NEWS, uniqueId(), {
        slug: slug,
        lang: lang,
        title: nTitle,
        excerpt: nExcerpt,
        body: bodyArr,
        date: nDate,
        hidden: false,
      });

      setNTitle("");
      setNSlug("");
      setNExcerpt("");
      setNBody("");
      setMsg("Post created");
      await loadNews();
    } catch (e: unknown) {
      setMsg(e instanceof Error ? e.message : "Create failed");
    } finally {
      setBusy(false);
    }
  };

  const input =
    "w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none text-sm";
  const btn =
    "px-5 py-2.5 rounded-full bg-[var(--accent)] text-white text-sm disabled:opacity-40";

  if (!ok) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 gap-3">
        <p className="text-sm opacity-40">SQMUSIC Editor</p>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="email"
          className="rounded-full border border-white/15 bg-white/5 px-5 h-12 w-full max-w-xs outline-none text-center"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && login()}
          placeholder="password"
          className="rounded-full border border-white/15 bg-white/5 px-5 h-12 w-full max-w-xs outline-none text-center"
        />
        <button type="button" onClick={login} className={btn}>
          Enter
        </button>
        {msg ? <p className="text-xs text-[var(--accent)]">{msg}</p> : null}
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-12 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-light">Editor</h1>
        <button type="button" onClick={logout} className="text-xs opacity-40">
          Log out
        </button>
      </div>

      <div className="flex flex-wrap gap-1">
        {LANGS.map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => setLang(l)}
            className={cx(
              lang === l,
              "px-3 py-1.5 rounded-full text-[11px] uppercase bg-[var(--accent)] text-white",
              "px-3 py-1.5 rounded-full text-[11px] uppercase border border-white/10 opacity-50"
            )}
          >
            {l}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab("pages")}
          className={cx(
            tab === "pages",
            "px-4 py-2 rounded-full text-xs uppercase bg-[var(--accent)] text-white",
            "px-4 py-2 rounded-full text-xs uppercase border border-white/10"
          )}
        >
          Pages
        </button>
        <button
          type="button"
          onClick={() => setTab("news")}
          className={cx(
            tab === "news",
            "px-4 py-2 rounded-full text-xs uppercase bg-[var(--accent)] text-white",
            "px-4 py-2 rounded-full text-xs uppercase border border-white/10"
          )}
        >
          News
        </button>
        <button
          type="button"
          onClick={() => setTab("login")}
          className={cx(
            tab === "login",
            "px-4 py-2 rounded-full text-xs uppercase bg-[var(--accent)] text-white",
            "px-4 py-2 rounded-full text-xs uppercase border border-white/10"
          )}
        >
          Login
        </button>
      </div>

      {msg ? <p className="text-xs text-[var(--accent)]">{msg}</p> : null}

      {tab === "login" ? (
        <div className="rounded-[24px] border border-white/10 p-5 space-y-3">
          <input
            type="password"
            value={curPassword}
            onChange={(e) => setCurPassword(e.target.value)}
            placeholder="Current password"
            className={input}
          />
          <input
            type="email"
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
            placeholder="New email"
            className={input}
          />
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="New password"
            className={input}
          />
          <button type="button" onClick={changeLogin} className={btn}>
            Save login
          </button>
        </div>
      ) : null}

      {tab === "pages" ? (
        <div className="space-y-4 rounded-[24px] border border-white/10 p-5">
          <div className="flex flex-wrap gap-1">
            {PAGE_KEYS.map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setPageKey(k)}
                className={cx(
                  pageKey === k,
                  "px-3 py-1.5 rounded-full text-[11px] bg-white/15",
                  "px-3 py-1.5 rounded-full text-[11px] opacity-40"
                )}
              >
                {k}
              </button>
            ))}
          </div>
          <p className="text-[11px] opacity-30">
            {docId ? "Editing id: " + docId : "New document"}
          </p>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title"
            className={input}
          />
          <textarea
            value={paragraphsText}
            onChange={(e) => setParagraphsText(e.target.value)}
            placeholder="Text (blank line = new paragraph)"
            rows={12}
            className={input}
          />
          <button type="button" disabled={busy} onClick={savePage} className={btn}>
            {"Save " + pageKey + " (" + lang + ")"}
          </button>
        </div>
      ) : null}

      {tab === "news" ? (
        <div className="space-y-6">
          <div className="rounded-[24px] border border-white/10 p-5 space-y-3">
            <input
              value={nTitle}
              onChange={(e) => setNTitle(e.target.value)}
              placeholder="Title"
              className={input}
            />
            <input
              value={nSlug}
              onChange={(e) => setNSlug(e.target.value)}
              placeholder="slug"
              className={input}
            />
            <input
              value={nExcerpt}
              onChange={(e) => setNExcerpt(e.target.value)}
              placeholder="Excerpt"
              className={input}
            />
            <input
              type="date"
              value={nDate}
              onChange={(e) => setNDate(e.target.value)}
              className={input}
            />
            <textarea
              value={nBody}
              onChange={(e) => setNBody(e.target.value)}
              placeholder="Body"
              rows={6}
              className={input}
            />
            <button
              type="button"
              disabled={busy || !nTitle}
              onClick={addPost}
              className={btn}
            >
              {"Add post (" + lang + ")"}
            </button>
          </div>
          <ul className="space-y-3">
            {posts.map((p) => (
              <li
                key={p.$id}
                className="rounded-[20px] border border-white/10 p-4 flex justify-between gap-2"
              >
                <div>
                  <div className="text-sm font-medium">{p.title}</div>
                  <div className="text-[11px] opacity-35">
                    {p.slug + " · " + p.date + (p.hidden ? " · hidden" : "")}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    className="text-[11px] px-3 py-1 rounded-full border border-white/10"
                    onClick={async () => {
                      await updateDocument(COL_NEWS, p.$id, {
                        hidden: !p.hidden,
                      });
                      await loadNews();
                    }}
                  >
                    {p.hidden ? "Show" : "Hide"}
                  </button>
                  <button
                    type="button"
                    className="text-[11px] px-3 py-1 rounded-full border border-red-500/40 text-red-400"
                    onClick={async () => {
                      if (!confirm("Delete?")) return;
                      await deleteDocument(COL_NEWS, p.$id);
                      await loadNews();
                    }}
                  >
                    Del
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
