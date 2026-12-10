
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";

export default function HomePage() {
  
  return (
    <section className="mx-auto max-w-4xl px-6 py-12 space-y-10">
      <header className="rounded-xl border border-neutral-800 bg-neutral-950/40 p-6">
        <h1 className="text-2xl font-semibold tracking-tight">Brandon Molitor</h1>

        <p className="mt-2 text-sm text-neutral-300">
          Naperville, IL{" "}
          <span className="mx-2 text-neutral-600">|</span>
          <a className="underline hover:text-neutral-100" href="tel:630-360-7709">
            630-360-7709
          </a>
          <span className="mx-2 text-neutral-600">|</span>
          <a className="underline hover:text-neutral-100" href="mailto:brandon@bmolitor.dev">
            brandon@bmolitor.dev
          </a>
          <span className="mx-2 text-neutral-600">|</span>
          <a
            className="underline hover:text-neutral-100"
            href="https://github.com/bmolitor-dev"
            target="_blank"
            rel="noreferrer"
          >
            github.com/bmolitor-dev
          </a>
        </p>

        <p className="mt-4 text-sm text-neutral-300">
          Software engineer focused on backend services, REST APIs, and production-style systems
          (Spring Boot, PostgreSQL, Flyway).
        </p>

        {/* <div className="mt-5 flex flex-wrap gap-2">
          <Link
            href="#projects"
            className="rounded-md border border-neutral-800 px-3 py-1.5 text-sm hover:bg-neutral-900"
          >
            View Projects
          </Link>
          <a
            href="https://github.com/GutsTheHawk"
            target="_blank"
            rel="noreferrer"
            className="rounded-md border border-neutral-800 px-3 py-1.5 text-sm hover:bg-neutral-900"
          >
            GitHub
          </a>
        </div> */}
      </header>

      {/* Projects */}
      <div id="projects" className="space-y-4">
        <h2 className="text-lg font-semibold">Projects</h2>

        <ul className="space-y-4">
          {projects.map((project) => (
            <ProjectCard
              key={project.slug}
                title={project.title}
                tags={project.tags ?? undefined}
                slug={project.slug}
            />
          ))}
        </ul>

        {projects.length === 0 ? (
          <p className="text-sm text-neutral-400">
            No projects published yet.
          </p>
        ) : null}
      </div>
      </section>
  );
}
