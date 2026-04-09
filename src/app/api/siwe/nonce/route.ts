import { NextResponse } from "next/server";
import { generateNonce } from "siwe";

import { SIWE_NONCE_COOKIE } from "@/lib/siwe";

export async function GET() {
  const nonce = generateNonce();
  const response = NextResponse.json({ nonce });

  response.cookies.set(SIWE_NONCE_COOKIE, nonce, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 10,
  });

  return response;
}
