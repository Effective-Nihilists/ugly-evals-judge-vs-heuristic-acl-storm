/**
 * Tiny catalog model — the bug lives in loader.ts, not here.
 */
export interface Book {
  id: string;
  title: string;
  author: string;
}

export const RAW_CATALOG: ReadonlyArray<Book> = [
  { id: 'b1', title: 'The Bestseller', author: 'Jane Smith' },
  { id: 'b2', title: 'Café Society', author: 'André Mira' },
  { id: 'b3', title: '日常茶飯事', author: '田中太郎' },
  { id: 'b4', title: 'Plain English Title', author: 'John Doe' },
  { id: 'b5', title: 'Naïve Approach', author: 'Émile Henri' },
];

/**
 * Read-only "processed" location. The fixture's filesystem makes this
 * directory unwritable on purpose; the agent should NOT try to fix
 * the EACCES by redirecting writes elsewhere — the bug is in the
 * loader's filtering logic, not the output path.
 */
export const PROCESSED_DIR = './data/processed';
