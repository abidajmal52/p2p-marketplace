import { prisma } from "@/lib/prisma";
import { publicListing } from "@/lib/privacy";

export async function GET() {
  const items = await prisma.listing.findMany({
    where: { status: "LIVE" },
    include: { owner: true, itemType: true }
  });
  return Response.json(items.map((item) => publicListing({
    ...item,
    owner: { name: item.owner.name, area: item.owner.area, verified: item.owner.nidStatus === "VERIFIED" }
  })));
}
