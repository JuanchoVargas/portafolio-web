import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export type Project = CollectionEntry<'projects'>;

export function slugOf(project: Project): string {
  return project.id.split('/').slice(1).join('/');
}

export async function getProjects(lang: Lang): Promise<Project[]> {
  const all = await getCollection(
    'projects',
    (entry) => entry.id.startsWith(`${lang}/`) && !entry.data.draft,
  );
  return all.sort((a, b) => a.data.order - b.data.order);
}

// El español vive en la raíz del sitio; el inglés, bajo /en/.
export function homePath(lang: Lang): string {
  return lang === 'es' ? '/' : '/en/';
}

export function projectPath(lang: Lang, slug: string): string {
  return lang === 'es' ? `/projects/${slug}/` : `/en/projects/${slug}/`;
}

// Ruta equivalente en el otro idioma.
export function switchLangPath(pathname: string, lang: Lang): string {
  if (lang === 'es') return pathname === '/' ? '/en/' : `/en${pathname}`;
  const rest = pathname.replace(/^\/en/, '');
  return rest === '' ? '/' : rest;
}
