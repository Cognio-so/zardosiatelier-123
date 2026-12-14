import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { checkCredentials, endSession, isAdmin, startSession } from "./admin-session.server";
import { recordLogin } from "./login-history.server";

export const loginAdmin = createServerFn({ method: "POST" })
  .validator(z.object({ username: z.string().max(200), password: z.string().max(200) }))
  .handler(async ({ data }) => {
    try {
      if (!checkCredentials(data.username.trim(), data.password)) {
        return { ok: false as const, error: "Invalid username or password. Please try again." };
      }
      startSession();
    } catch (error) {
      return { ok: false as const, error: (error as Error).message };
    }
    await recordLogin();
    return { ok: true as const };
  });

export const checkAdminSession = createServerFn({ method: "GET" }).handler(async () => ({
  valid: isAdmin(),
}));

export const logoutAdmin = createServerFn({ method: "POST" }).handler(async () => {
  endSession();
  return { ok: true };
});
