export const APPWRITE_ENDPOINT = "https://fra.cloud.appwrite.io/v1";
export const APPWRITE_PROJECT = "6ae528c7000f827c16be";
export const DB_ID = "sqmusic";
export const COL_PAGES = "pages";
export const COL_NEWS = "news";
export const COL_META = "meta";

function headers(session) {
  const h = {
    "Content-Type": "application/json",
    "X-Appwrite-Project": APPWRITE_PROJECT,
  };
  if (session) h["X-Appwrite-Session"] = session;
  return h;
}

export function saveSession(id) {
  if (typeof localStorage !== "undefined") localStorage.setItem("sq_aw_session", id);
}
export function loadSession() {
  if (typeof localStorage === "undefined") return undefined;
  return localStorage.getItem("sq_aw_session") || undefined;
}
export function clearSession() {
  if (typeof localStorage !== "undefined") localStorage.removeItem("sq_aw_session");
}

async function req(path, opts = {}) {
  const session = opts.session === null ? undefined : (opts.session ?? loadSession());
  const { session: _drop, ...rest } = opts;
  const res = await fetch(APPWRITE_ENDPOINT + path, {
    ...rest,
    headers: { ...headers(session), ...(opts.headers || {}) },
  });
  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  if (!res.ok) {
    const msg =
      data && typeof data === "object" && data.message
        ? String(data.message)
        : "HTTP " + res.status;
    throw new Error(msg);
  }
  return data;
}

export async function loginEmail(email, password) {
  const data = await req("/account/sessions/email", {
    method: "POST",
    body: JSON.stringify({ email, password }),
    session: null,
  });
  saveSession(data.secret || data.$id);
  return data;
}

export async function getAccount() {
  return req("/account");
}

export async function logout() {
  try { await req("/account/sessions/current", { method: "DELETE" }); } catch {}
  clearSession();
}

export function qEqual(attr, value) {
  return 'equal("' + attr + '", ["' + value + '"])';
}
export function qOrderDesc(attr) {
  return 'orderDesc("' + attr + '")';
}
export function qLimit(n) {
  return "limit(" + n + ")";
}

export async function listDocuments(collectionId, queries = []) {
  const params = new URLSearchParams();
  queries.forEach((q) => params.append("queries[]", q));
  const qs = params.toString();
  const path =
    "/databases/" +
    DB_ID +
    "/collections/" +
    collectionId +
    "/documents" +
    (qs ? "?" + qs : "");
  return req(path);
}

export async function createDocument(collectionId, documentId, data) {
  return req(
    "/databases/" + DB_ID + "/collections/" + collectionId + "/documents",
    {
      method: "POST",
      body: JSON.stringify({
        documentId: documentId,
        data: data,
        permissions: [
          'read("any")',
          'update("any")',
          'delete("any")',
        ],
      }),
    }
  );
}

export async function updateDocument(collectionId, documentId, data) {
  return req(
    "/databases/" +
      DB_ID +
      "/collections/" +
      collectionId +
      "/documents/" +
      documentId,
    {
      method: "PATCH",
      body: JSON.stringify({ data: data }),
    }
  );
}

export async function deleteDocument(collectionId, documentId) {
  return req(
    "/databases/" +
      DB_ID +
      "/collections/" +
      collectionId +
      "/documents/" +
      documentId,
    { method: "DELETE" }
  );
}

export function uniqueId() {
  return "unique()";
}

export class Client {
  setEndpoint() { return this; }
  setProject() { return this; }
}
export class Account {
  get() { return getAccount(); }
  createEmailPasswordSession(e, p) { return loginEmail(e, p); }
  deleteSession() { return logout(); }
}
export class Databases {
  listDocuments(db, col, queries = []) {
    return listDocuments(col, queries);
  }
}
export const ID = { unique: () => "unique()" };
export const Query = {
  equal: (a, v) => qEqual(a, v),
  orderDesc: (a) => qOrderDesc(a),
  limit: (n) => qLimit(n),
};
export function createClient() { return new Client(); }
export function getAccountApi() { return new Account(); }
export function getDatabases() {
  return {
    listDocuments: (_db, col, q = []) => listDocuments(col, q),
    createDocument: (_db, col, id, data) => createDocument(col, id, data),
    updateDocument: (_db, col, id, data) => updateDocument(col, id, data),
    deleteDocument: (_db, col, id) => deleteDocument(col, id),
  };
}
