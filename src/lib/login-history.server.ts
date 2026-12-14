import { getRequestHeader } from "@tanstack/react-start/server";
import { readPrivate, writePrivate } from "./private-store.server";

export const LOGIN_HISTORY_KEY = "admin-data/login-history.json";

export async function recordLogin() {
  try {
    const history = await readPrivate<object[]>(LOGIN_HISTORY_KEY, []);
    const entry = {
      id: `login_${Date.now()}`,
      userAgent: (getRequestHeader("user-agent") ?? "").slice(0, 512),
      createdAt: new Date().toISOString(),
    };
    await writePrivate(LOGIN_HISTORY_KEY, [entry, ...history].slice(0, 100));
  } catch {
    console.warn("Login history could not be saved.");
  }
}
