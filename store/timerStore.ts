import { create } from 'zustand';

interface TimerState {
  isActive: boolean;
  seconds: number;
  activeBookId: string | null;
  startTimer: (bookId: string) => void;
  stopTimer: () => number; 
  tick: () => void;
}

export const useTimerStore = create<TimerState>((set, get) => ({
  isActive: false,
  seconds: 0,
  activeBookId: null,
  startTimer: (bookId) => set({ isActive: true, activeBookId: bookId, seconds: 0 }),
  stopTimer: () => {
    const { seconds } = get();
    set({ isActive: false, seconds: 0, activeBookId: null });
    return seconds;
  },
  tick: () => set((state) => ({ seconds: state.seconds + 1 })),
}));