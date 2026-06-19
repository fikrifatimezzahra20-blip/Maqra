export interface ReadingSession {
  id: string;
  bookId: string;
  startTime: string; 
  endTime?: string;  
  duration: number;  
  pagesRead?: number; 
}