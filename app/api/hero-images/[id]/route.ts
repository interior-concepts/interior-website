import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export const dynamic = "force-dynamic"

// PATCH - update title, sortOrder, or active state
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: rawId } = await params
    const id = BigInt(rawId)
    const body = await request.json()
    const { title, sortOrder, active, url } = body

    const data: any = {}
    if (title !== undefined) data.title = title
    if (sortOrder !== undefined) data.sortOrder = sortOrder
    if (active !== undefined) data.active = active
    if (url !== undefined) data.url = url

    const updated = await prisma.heroImage.update({
      where: { id },
      data,
    })

    return NextResponse.json({
      id: updated.id.toString(),
      url: updated.url,
      title: updated.title,
      sortOrder: updated.sortOrder,
      active: updated.active,
      createdAt: updated.createdAt.toISOString(),
    })
  } catch (error: any) {
    console.error("PATCH /api/hero-images/[id] error:", error)
    return NextResponse.json(
      { error: error?.message || "Failed to update hero image" },
      { status: 500 }
    )
  }
}

// DELETE - permanently remove a hero image record
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: rawId } = await params
    const id = BigInt(rawId)
    await prisma.heroImage.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error("DELETE /api/hero-images/[id] error:", error)
    return NextResponse.json(
      { error: error?.message || "Failed to delete hero image" },
      { status: 500 }
    )
  }
}
