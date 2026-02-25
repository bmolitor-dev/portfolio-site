import { projects } from "../../../data/projects";

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <section className="prose">
        <h1 className="text-3xl font-bold">Project Not Found</h1>
        <p>No project data was found for the slug: {slug}</p>
      </section>
    );
  }

  return (
    <section className="prose">
      <h1 className="text-3xl font-bold">{project.title}</h1>
      <p className="mt-4">{project.description}</p>
    </section>
  );
}