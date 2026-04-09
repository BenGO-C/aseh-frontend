import { ProfileClient } from "@/components/profile/profile-client";
import { prisma } from "@/lib/db";
import { getSiweSession } from "@/lib/siwe";

export default async function ProfilePage() {
  const session = await getSiweSession();

  const dbUser = session
    ? await prisma.user.findUnique({
        where: { address: session.address.toLowerCase() },
        include: {
          assets: {
            orderBy: { createdAt: "desc" },
          },
        },
      })
    : null;

  const assets = dbUser
    ? dbUser.assets.map((asset: (typeof dbUser.assets)[number]) => ({
        id: asset.id,
        assetId: asset.assetId,
        sourceAssetId: asset.sourceAssetId,
        title: asset.title,
        author: asset.author,
        creatorId: asset.creatorId,
        creatorName: asset.creatorName,
        price: asset.price,
        currency: asset.currency,
        category: asset.category,
        description: asset.description,
        coverImage: asset.coverImage,
        version: asset.version,
        ownershipStatus: asset.ownershipStatus,
        clonedFrom: asset.clonedFrom,
        createdAt: asset.createdAt.toISOString(),
      }))
    : [];

  return (
    <ProfileClient
      isAuthenticated={!!session}
      dbUser={
        dbUser
          ? {
              displayName: dbUser.displayName,
              address: dbUser.address,
              chainId: dbUser.chainId,
              lastLoginAt: dbUser.lastLoginAt?.toISOString() ?? null,
              createdAt: dbUser.createdAt.toISOString(),
            }
          : null
      }
      assets={assets}
    />
  );
}
