//import { projects } from "../../data/projects";
import { getProjectsPage } from "@/src/lib/portfolioApi";
import { ProjectCard } from "../../components/ProjectCard";

export default async function ProjectsPage() {
  const page = await getProjectsPage(0, 20);

  return (
    <section className="prose">
      <h1 className="text-3xl font-bold">Projects</h1>
      
      <ul className="mt-6 space-y-4">
        {page.items.map((project) => (
          <ProjectCard
            key={project.slug}
            title={project.title}
            tags={project.tags}
            slug={project.slug}
          />
        ))}
      </ul>
    </section>
  );
}