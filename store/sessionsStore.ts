import { create } from 'zustand';
import { ReadingSession } from '../types/Session';

interface SessionsState {
  sessions: ReadingSession[];
  saveSession: (session: ReadingSession) => void;
}

export const useSessionsStore = create<SessionsState>((set) => ({
  sessions: [],
  saveSession: (session) => {
    // TODO: Implement saveSession logic (saving reading time, pages read)
  },
}));
