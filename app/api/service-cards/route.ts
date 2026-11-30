import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export const dynamic = "force-dynamic"
export const revalidate = 0

const DEFAULT_CARDS = [
  {
    title: "Residential Interior",
    subtitle: "Homes & Villas",
    description: "Crafting luxury home interiors, duplexes, and apartment spaces tailored to your personal style and way of living.",
    href: "/services/residential",
    imageUrl: null,
    sortOrder: 0,
    active: true,
  },
  {
    title: "Commercial & Workspace",
    subtitle: "Offices & Lounges",
    description: "Designing corporate offices, retail boutiques, and hospitality venues engineered to elevate your brand identity.",
    href: "/services/commercial",
    imageUrl: null,
    sortOrder: 1,
    active: true,
  },
  {
    title: "Architectural Planning",
    subtitle: "Structure & Facade",
    description: "End-to-end structural planning, 3D facade elevation, and comprehensive architectural blueprints for your vision.",
    href: "/services/architectural",
    imageUrl: null,
    sortOrder: 2,
    active: true,
  },
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const includeAll = searchParams.get("all") === "true"

    let cards = await prisma.serviceCard.findMany({
      where: includeAll ? undefined : { active: true },
      orderBy: { sortOrder: "asc" },
    })

    // Auto-seed if table is empty
    if (cards.length === 0) {
      await prisma.serviceCard.createMany({
        data: DEFAULT_CARDS,
      })
      cards = await prisma.serviceCard.findMany({
        where: includeAll ? undefined : { active: true },
        orderBy: { sortOrder: "asc" },
      })
    }

    const serialized = cards.map((c) => ({
      id: c.id.toString(),
      title: c.title,
      subtitle: c.subtitle,
      description: c.description,
      href: c.href,
      imageUrl: c.imageUrl,
      sortOrder: c.sortOrder,
      active: c.active,
      createdAt: c.createdAt.toISOString(),
      updatedAt: c.updatedAt.toISOString(),
    }))

    return NextResponse.json({ success: true, data: serialized })
  } catch (e: any) {
    console.error("GET /api/service-cards error:", e)
    return NextResponse.json(
      { success: false, error: e?.message || "Failed to fetch service cards" },
      { status: 500 }
    )
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { title, subtitle, description, href, imageUrl, sortOrder, active } = body

    if (!title || !description || !href) {
      return NextResponse.json(
        { error: "Title, description, and link (href) are required" },
        { status: 400 }
      )
    }

    const maxOrder = await prisma.serviceCard.aggregate({ _max: { sortOrder: true } })
    const nextOrder = sortOrder !== undefined ? sortOrder : (maxOrder._max.sortOrder ?? -1) + 1

    const card = await prisma.serviceCard.create({
      data: {
        title,
        subtitle: subtitle || null,
        description,
        href,
        imageUrl: imageUrl || null,
        sortOrder: nextOrder,
        active: active !== undefined ? Boolean(active) : true,
      },
    })

    return NextResponse.json(
      {
        success: true,
        data: {
          id: card.id.toString(),
          title: card.title,
          subtitle: card.subtitle,
          description: card.description,
          href: card.href,
          imageUrl: card.imageUrl,
          sortOrder: card.sortOrder,
          active: card.active,
        },
      },
      { status: 201 }
    )
  } catch (e: any) {
    console.error("POST /api/service-cards error:", e)
    return NextResponse.json(
      { success: false, error: e?.message || "Failed to create service card" },
      { status: 500 }
    )
  }
}
