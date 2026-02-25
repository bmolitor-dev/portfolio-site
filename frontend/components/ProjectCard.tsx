type ProjectCardProps = {
  title: string;
  description: string;
  slug: string;
};

export function ProjectCard({ title, description, slug }: ProjectCardProps) {
  return (
    <li>
      <a href={`/projects/${slug}`} className="text-blue-600 hover:underline block">
        <h2 className="text-xl font-semibold">{title}</h2>
      </a>
      <p className="text-gray-700">{description}</p>
    </li>
  );
}
