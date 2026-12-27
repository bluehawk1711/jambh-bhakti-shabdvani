import { queryOptions } from '@tanstack/react-query';
import { bhaktiItems, contentIndex, dhams, events, kathas, rules, sabads } from './content/data';

export const contentKeys = {
  all: ['bundled-content'] as const,
  search: (query: string) => ['bundled-content', 'search', query] as const,
};

export async function getBundledContent() {
  return { sabads, rules, bhaktiItems, kathas, dhams, events, contentIndex };
}

export const bundledContentQuery = queryOptions({
  queryKey: contentKeys.all,
  queryFn: getBundledContent,
  staleTime: Infinity,
  gcTime: Infinity,
});

export function searchBundledContent(query: string) {
  const needle = query.trim().toLocaleLowerCase('hi-IN');
  if (!needle) return [];
  return contentIndex.filter((item) =>
    `${item.title} ${item.subtitle ?? ''}`.toLocaleLowerCase('hi-IN').includes(needle),
  );
}
