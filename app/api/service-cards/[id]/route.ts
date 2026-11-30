import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    const body = await req.json()
    const card = await prisma.serviceCard.update({
      where: { id: BigInt(id) },
      data: {
        ...(body.title !== undefined && { title: body.title }),
        ...(body.subtitle !== undefined && { subtitle: body.subtitle }),
        ...(body.description !== undefined && { description: body.description }),
        ...(body.href !== undefined && { href: body.href }),
        ...(body.imageUrl !== undefined && { imageUrl: body.imageUrl }),
        ...(body.sortOrder !== undefined && { sortOrder: Number(body.sortOrder) }),
        ...(body.active !== undefined && { active: Boolean(body.active) }),
      },
    })
    return NextResponse.json({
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
    })
  } catch (e: any) {
    console.error("PATCH /api/service-cards/[id] error:", e)
    return NextResponse.json(
      { success: false, error: e?.message || "Failed to update service card" },
      { status: 500 }
    )
  }
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    await prisma.serviceCard.delete({ where: { id: BigInt(id) } })
    return NextResponse.json({ success: true })
  } catch (e: any) {
    console.error("DELETE /api/service-cards/[id] error:", e)
    return NextResponse.json(
      { success: false, error: e?.message || "Failed to delete service card" },
      { status: 500 }
    )
  }
}
