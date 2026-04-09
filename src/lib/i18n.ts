import { cookies } from "next/headers";

export type AppLocale = "zh" | "en";

export async function getServerLocale(): Promise<AppLocale> {
  const cookieStore = await cookies();
  const value = cookieStore.get("aseh-locale")?.value;
  return value === "en" ? "en" : "zh";
}
