import projectData from "./projects.json";

export type Project = {
  slug: string;
  title: string;
  description: string;
  tags: string[] | null;
  createdAt: string;
};

export const projects: Project[] = projectData;

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
