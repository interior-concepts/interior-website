import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { prisma } from "@/lib/prisma"
import { ProjectDetailView } from "@/components/projects/project-detail-view"
import type { Project } from "@/lib/projects-data"

export const dynamic = "force-dynamic"
export const revalidate = 0

function serializeProject(project: any): Project {
  return {
    ...project,
    id: Number(project.id),
    createdAt: project.createdAt instanceof Date ? project.createdAt.toISOString() : project.createdAt,
    updatedAt: project.updatedAt instanceof Date ? project.updatedAt.toISOString() : project.updatedAt,
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const numericId = Number(id)
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return { title: "Project Not Found" }
  }

  const project = await prisma.project.findUnique({
    where: { id: BigInt(numericId) },
  })

  if (!project) {
    return { title: "Project Not Found" }
  }

  return {
    title: `${project.title} | Projects`,
    description: project.description || `Explore ${project.title} in ${project.location} by Interior Concepts Studio.`,
  }
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const numericId = Number(id)
  if (!Number.isInteger(numericId) || numericId <= 0) {
    notFound()
  }

  const project = await prisma.project.findUnique({
    where: { id: BigInt(numericId) },
  })

  if (!project) {
    notFound()
  }

  return <ProjectDetailView project={serializeProject(project)} />
}
