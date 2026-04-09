import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { SiweMessage } from "siwe";

import { prisma } from "@/lib/db";
import { SIWE_NONCE_COOKIE, SIWE_SESSION_COOKIE } from "@/lib/siwe";

type VerifyBody = {
  message?: string;
  signature?: string;
};

export async function POST(request: Request) {
  const body = (await request.json()) as VerifyBody;
  const cookieStore = await cookies();
  const nonce = cookieStore.get(SIWE_NONCE_COOKIE)?.value;

  if (!body.message || !body.signature || !nonce) {
    return NextResponse.json({ ok: false, error: "Missing SIWE payload" }, { status: 400 });
  }

  try {
    const message = new SiweMessage(body.message);
    const domain = new URL(request.url).hostname;

    const result = await message.verify({
      signature: body.signature,
      nonce,
      domain,
    });

    if (!result.success) {
      return NextResponse.json({ ok: false, error: "Verification failed" }, { status: 401 });
    }

    const loginAt = new Date();

    const user = await prisma.user.upsert({
      where: { address: result.data.address.toLowerCase() },
      update: {
        chainId: result.data.chainId,
        lastLoginAt: loginAt,
        walletLabel: result.data.address,
      },
      create: {
        address: result.data.address.toLowerCase(),
        chainId: result.data.chainId,
        walletLabel: result.data.address,
        displayName: "ASEH User",
        lastLoginAt: loginAt,
      },
    });

    const response = NextResponse.json({
      ok: true,
      address: result.data.address,
      chainId: result.data.chainId,
      userId: user.id,
    });

    response.cookies.set(
      SIWE_SESSION_COOKIE,
      JSON.stringify({
        address: result.data.address.toLowerCase(),
        chainId: result.data.chainId,
        issuedAt: loginAt.toISOString(),
      }),
      {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      },
    );

    response.cookies.delete(SIWE_NONCE_COOKIE);

    return response;
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Unknown SIWE error" },
      { status: 400 },
    );
  }
}
