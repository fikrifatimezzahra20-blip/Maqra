export interface ReadingSession {
  id: string;
  bookId: string;
  startTime: number;
  endTime: number | null;
  durationSeconds: number;
  startPage: number;
  endPage: number;
  pagesRead: number;
}
