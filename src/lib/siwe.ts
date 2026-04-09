import { cookies } from "next/headers";

export const SIWE_NONCE_COOKIE = "aseh_siwe_nonce";
export const SIWE_SESSION_COOKIE = "aseh_siwe_session";

export type SiweSession = {
  address: string;
  chainId: number;
  issuedAt: string;
};

export async function getSiweSession(): Promise<SiweSession | null> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(SIWE_SESSION_COOKIE)?.value;

  if (!raw) return null;

  try {
    return JSON.parse(raw) as SiweSession;
  } catch {
    return null;
  }
}
