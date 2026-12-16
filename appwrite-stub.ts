export class Client {
  setEndpoint(_e?: string) {
    return this;
  }
  setProject(_p?: string) {
    return this;
  }
}

export class Account {
  constructor(_c?: unknown) {}
  get() {
    return Promise.reject(new Error("appwrite stub"));
  }
  createEmailPasswordSession(_e?: string, _p?: string) {
    return Promise.reject(new Error("appwrite stub"));
  }
  deleteSession(_id?: string) {
    return Promise.resolve();
  }
}

export class Databases {
  constructor(_c?: unknown) {}
  listDocuments() {
    return Promise.resolve({ total: 0, documents: [] });
  }
  createDocument() {
    return Promise.reject(new Error("appwrite stub"));
  }
  updateDocument() {
    return Promise.reject(new Error("appwrite stub"));
  }
  deleteDocument() {
    return Promise.reject(new Error("appwrite stub"));
  }
}

export const ID = {
  unique: () => "unique()",
};

export const Query = {
  equal: (..._args: unknown[]) => "",
  orderDesc: (..._args: unknown[]) => "",
  limit: (..._args: unknown[]) => "",
};
