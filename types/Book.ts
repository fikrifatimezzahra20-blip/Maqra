export interface Book {
  id: string;
  title: string;
  author: string;
  cover: string;
  language?: string;
  pages?: number;
  currentPage?: number;
  description?: string;
  excerpt?: string;
  category?: string;
  status?: 'To Read' | 'Reading' | 'Finished' | 'Completed';
  sourceLink?: string;
}
