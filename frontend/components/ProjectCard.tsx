import Link from "next/link";

type ProjectCardProps = {
  title: string;
  tags?: string[];
  slug: string;
};

export function ProjectCard({ title, tags, slug }: ProjectCardProps) {
  return (
    <li>
      <Link
        href={`/projects/${slug}`}
        className="block rounded-xl border border-neutral-800 bg-neutral-950/40 p-5 hover:bg-neutral-900/50"
      >
        <h3 className="text-base font-semibold">{title}</h3>
        {tags?.length ? (
        <div className="mt-2 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key = {tag} className="text-xs rounded bg-muted px-2 py-1">
              {tag}
            </span>
          ))}
        </div>
      ) :null}
      </Link>
    </li>
  );
}
