export type ProjectListItem = {
    slug: string;
    title: string;
    tags: string[];
    createdAt: string; // ISO string from backend
};

export type ProjectsPage = {
    items: ProjectListItem[];
    pageNum: number;
    size: number;
    totalItems: number;
    totalPages: number;
    hasNext: boolean;
};

export type ProjectDetail = {
    slug: string;
    title: string;
    description: string; //Markdown text
    tags: string[];
    createdAt: string;
};

function getApiBaseUrl(): string {
    const baseUrl = process.env.API_BASE_URL;
    if (!baseUrl) {
        throw new Error("API_BASE_URL is not set. Add to .env.local");
    }
    return baseUrl;
}

async function fetchJson<T>(path: string): Promise<T> {
    const url = `${getApiBaseUrl()}${path}`;

    const res = await fetch(url, {
        cache: "no-store",
    });

    if(!res.ok) {
        throw new Error(`Request failed: ${res.status} ${res.statusText} (${url})`);
    }

    return (await res.json()) as T;
}

export async function getProjectsPage(pageNum = 0, size = 20): Promise<ProjectsPage> {
    return fetchJson<ProjectsPage>(`/api/projects?page=${pageNum}&size=${size}`);
}

export async function getProjectBySlug(slug: string): Promise<ProjectDetail> {
    return fetchJson<ProjectDetail>(`/api/projects/${encodeURIComponent(slug)}`);
}