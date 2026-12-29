import type { CollectionEntry } from 'astro:content';

type Project = CollectionEntry<'projects'>;

/** URL segment for a technology page, e.g. /tech/react. */
export function techSlug(tag: string) {
  return tag.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

/** Every technology with the projects that use it, newest project first. */
export function groupByTech(projects: Project[]) {
  const groups = new Map<string, Project[]>();
  const sorted = [...projects].sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
  for (const project of sorted) {
    for (const tag of project.data.tags) {
      groups.set(tag, [...(groups.get(tag) ?? []), project]);
    }
  }
  return groups;
}
