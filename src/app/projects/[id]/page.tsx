import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROPERTY_PROJECTS } from "@/data/portfolio";
import { ProjectDetailClient } from "@/components/ProjectDetailClient";

export function generateStaticParams() {
  return PROPERTY_PROJECTS.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = PROPERTY_PROJECTS.find((p) => p.id === id);

  if (!project) {
    return {
      title: "Project Not Found | Muhamad Bayu Khayatullah",
    };
  }

  return {
    title: `${project.title.en} | Muhamad Bayu Khayatullah`,
    description: project.summary.en,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = PROPERTY_PROJECTS.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  return <ProjectDetailClient project={project} />;
}
