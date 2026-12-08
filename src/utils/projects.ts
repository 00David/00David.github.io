import { getCollection, type CollectionEntry } from 'astro:content';
import { FEATURED_PROJECTS, PROJECT_ORDER } from '@/site.config';

type Project = CollectionEntry<'project'>;

// Looks up each id in `all`, failing the build on an unknown or repeated id.
function byIds(all: Project[], ids: readonly string[], listName: string): Project[] {
    const byId = new Map(all.map((entry) => [entry.id, entry]));
    const seen = new Set<string>();
    return ids.map((id) => {
        const entry = byId.get(id);
        if (!entry) throw new Error(`${listName}: no project with id "${id}".`);
        if (seen.has(id)) throw new Error(`${listName}: "${id}" is listed twice.`);
        seen.add(id);
        return entry;
    });
}

// Every published project, in PROJECT_ORDER.
export async function getProjects(): Promise<Project[]> {
    const all = await getCollection('project');
    const ordered = byIds(all, PROJECT_ORDER, 'PROJECT_ORDER');
    const missing = all.filter((entry) => !entry.data.draft && !ordered.includes(entry));
    if (missing.length > 0) {
        throw new Error(
            `PROJECT_ORDER is missing: ${missing.map((entry) => `"${entry.id}"`).join(', ')}.`,
        );
    }
    return ordered.filter((entry) => !entry.data.draft);
}

// The homepage selection, in FEATURED_PROJECTS order. Drafts are skipped.
export async function getFeaturedProjects(): Promise<Project[]> {
    const all = await getCollection('project');
    return byIds(all, FEATURED_PROJECTS, 'FEATURED_PROJECTS').filter((entry) => !entry.data.draft);
}
