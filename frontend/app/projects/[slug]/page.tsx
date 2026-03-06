//import { projects } from "../../../data/projects";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getProjectBySlug } from "@/src/lib/portfolioApi";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProjectPage({params}: ProjectPageProps) {
  const { slug } = await params;
  
  let project;
  try {
    project = await getProjectBySlug(slug);
  } catch {
    notFound();
  }

  return (
    <section className="mx-auto max-w-4xl px-6 py-12 space-y-10">
      <h1 className="text-3xl font-bold">{project.title}</h1>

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