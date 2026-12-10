import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getProjectBySlug, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProjectPage({params}: ProjectPageProps) {
  const { slug } = await params;
  
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  return (
    <section className="mx-auto max-w-4xl px-6 py-12 space-y-10">
      <h1 className="text-3xl font-bold">{project.title}</h1>

      {project.slug === "portfolio-site" ? (
        <p className="mt-4 rounded-lg border border-neutral-700 p-4 text-sm text-neutral-300">
          This write-up describes the original Spring Boot and PostgreSQL implementation.
          The live portfolio now serves static pages generated from repository content on Vercel.
        </p>
      ) : null}

      {project.tags?.length ? (
        <p className="text-sm text-gray-100 mt-2">
          {project.tags.join(" • ")}
        </p>
      ) : null}
      
      <article className="prose prose-invert mt-6 max-w-none">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {project.description}
      </ReactMarkdown>
      </article>
    </section>
  );
}
