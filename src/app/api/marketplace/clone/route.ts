import { NextResponse } from "next/server";

import { prisma } from "@/lib/db";
import { getSiweSession } from "@/lib/siwe";

type CloneBody = {
  assetId?: string;
  sourceAssetId?: string;
  title?: string;
  author?: string;
  creatorId?: string;
  creatorName?: string;
  price?: string;
  currency?: string;
  category?: string;
  description?: string;
  coverImage?: string;
  version?: string;
  ownershipStatus?: string;
  clonedFrom?: string;
};

export async function POST(request: Request) {
  const session = await getSiweSession();

  if (!session) {
    return NextResponse.json({ ok: false, error: "Please sign in first" }, { status: 401 });
  }

  const body = (await request.json()) as CloneBody;

  if (
    !body.assetId ||
    !body.sourceAssetId ||
    !body.title ||
    !body.author ||
    !body.creatorId ||
    !body.creatorName ||
    !body.price ||
    !body.currency ||
    !body.category ||
    !body.description ||
    !body.coverImage ||
    !body.version ||
    !body.ownershipStatus ||
    !body.clonedFrom
  ) {
    return NextResponse.json({ ok: false, error: "Missing asset payload" }, { status: 400 });
  }

  const user = await prisma.user.findUnique({
    where: { address: session.address.toLowerCase() },
  });

  if (!user) {
    return NextResponse.json({ ok: false, error: "User record not found" }, { status: 404 });
  }

  const existing = await prisma.userAsset.findUnique({
    where: {
      userId_assetId: {
        userId: user.id,
        assetId: body.assetId,
      },
    },
  });

  if (existing) {
    return NextResponse.json(
      {
        ok: true,
        duplicated: true,
        asset: existing,
        message: "Asset already exists in your profile",
      },
      { status: 200 },
    );
  }

  const asset = await prisma.userAsset.create({
    data: {
      userId: user.id,
      assetId: body.assetId,
      sourceAssetId: body.sourceAssetId,
      title: body.title,
      author: body.author,
      creatorId: body.creatorId,
      creatorName: body.creatorName,
      price: body.price,
      currency: body.currency,
      category: body.category,
      description: body.description,
      coverImage: body.coverImage,
      version: body.version,
      ownershipStatus: body.ownershipStatus,
      clonedFrom: body.clonedFrom,
    },
  });

  return NextResponse.json({ ok: true, duplicated: false, asset });
}
