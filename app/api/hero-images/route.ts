import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export const dynamic = "force-dynamic"
export const revalidate = 0

// GET - fetch hero images ordered by sortOrder (pass ?all=true for admin)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const includeAll = searchParams.get("all") === "true"

    const images = await prisma.heroImage.findMany({
      where: includeAll ? undefined : { active: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    })

    const serialized = images.map((img) => ({
      id: img.id.toString(),
      url: img.url,
      title: img.title,
      sortOrder: img.sortOrder,
      active: img.active,
      createdAt: img.createdAt.toISOString(),
    }))

    return NextResponse.json({ success: true, data: serialized })
  } catch (error: any) {
    console.error("GET /api/hero-images error:", error)
    return NextResponse.json(
      { error: error?.message || "Failed to fetch hero images" },
      { status: 500 }
    )
  }
}

// POST - add a new hero image
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { url, title, sortOrder } = body

    if (!url) {
      return NextResponse.json({ error: "Image URL is required" }, { status: 400 })
    }

    // Find max sortOrder to place new image at end
    const maxOrder = await prisma.heroImage.aggregate({ _max: { sortOrder: true } })
    const nextOrder =
      sortOrder !== undefined ? sortOrder : (maxOrder._max.sortOrder ?? -1) + 1

    const image = await prisma.heroImage.create({
      data: {
        url,
        title: title || null,
        sortOrder: nextOrder,
        active: true,
      },
    })

    return NextResponse.json(
      {
        id: image.id.toString(),
        url: image.url,
        title: image.title,
        sortOrder: image.sortOrder,
        active: image.active,
        createdAt: image.createdAt.toISOString(),
      },
      { status: 201 }
    )
  } catch (error: any) {
    console.error("POST /api/hero-images error:", error)
    return NextResponse.json(
      { error: error?.message || "Failed to add hero image" },
      { status: 500 }
    )
  }
}
