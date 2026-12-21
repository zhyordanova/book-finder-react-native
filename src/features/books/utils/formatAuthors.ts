import { formatList } from './formatList';

export function formatAuthors(authors?: string[]) {
  return formatList(authors, 'Unknown author');
}
