export const bookQueryKeys = {
  all: ['books'] as const,

  search: (query: string) => [...bookQueryKeys.all, 'search', query] as const,

  details: (workId: string) =>
    [...bookQueryKeys.all, 'details', workId] as const,

  edition: (workId: string) =>
    [...bookQueryKeys.all, 'edition', workId] as const,
};
