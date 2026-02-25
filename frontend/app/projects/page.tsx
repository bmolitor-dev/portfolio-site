import { projects } from "../../data/projects";
import { ProjectCard } from "../../components/ProjectCard";

export default function ProjectsPage() {
  return (
    <section className="prose">
      <h1 className="text-3xl font-bold">Projects</h1>
      
      <ul className="mt-6 space-y-4">
        {projects.map((project) => (
          <ProjectCard
            key={project.slug}
            title={project.title}
            description={project.description}
            slug={project.slug}
          />
        ))}
      </ul>
    </section>
  );
}