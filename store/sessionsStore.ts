import { create } from 'zustand';
import { ReadingSession } from '../types/Session';
import { storage } from '../lib/storage';

const SESSIONS_STORAGE_KEY = '@maqra_sessions';

interface SessionsState {
  sessions: ReadingSession[];
  isLoading: boolean;
  loadSessions: () => Promise<void>;
  saveSession: (session: ReadingSession) => void;
}


export const useSessionsStore = create<SessionsState>((set) => ({
  sessions: [],
  isLoading: true,

  loadSessions: async () => {
    set({ isLoading: true });
    const storedSessions = await storage.load(SESSIONS_STORAGE_KEY);
    
    if (storedSessions) {
      set({ sessions: storedSessions, isLoading: false });
    } else {
      set({ sessions: [], isLoading: false });
    }
  },

  saveSession: (session) => {
    set((state) => {
      const newSessions = [...state.sessions, session];
      storage.save(SESSIONS_STORAGE_KEY, newSessions);
      return { sessions: newSessions };
    });
  },
}));