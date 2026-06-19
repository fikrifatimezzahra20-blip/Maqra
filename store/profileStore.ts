import { create } from 'zustand';
import { UserProfile } from '../types/User';
import { storage } from '../lib/storage';

const PROFILE_STORAGE_KEY = '@maqra_profile';

interface ProfileState {
  profile: UserProfile | null;
  isLoading: boolean;
  loadProfile: () => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => void;
  updateGoal: (goal: number) => void;
}

export const useProfileStore = create<ProfileState>((set, get) => ({
  profile: null,
  isLoading: true,

  loadProfile: async () => {
    set({ isLoading: true });
    const storedProfile = await storage.load(PROFILE_STORAGE_KEY);
    
    if (storedProfile) {
      set({ profile: storedProfile, isLoading: false });
    } else {
const defaultProfile: UserProfile = {
        id: 'user_1',
        name: '9ari2', 
        readerLevel: 'Beginner',
        annualGoal: 12, 
      };
      set({ profile: defaultProfile, isLoading: false });
      await storage.save(PROFILE_STORAGE_KEY, defaultProfile);
    }
  },

  updateProfile: (updates) => {
    set((state) => {
      if (!state.profile) return state; 
      
      const newProfile = { ...state.profile, ...updates };
      storage.save(PROFILE_STORAGE_KEY, newProfile);
      
      return { profile: newProfile };
    });
  },

  updateGoal: (goal) => {
    set((state) => {
      if (!state.profile) return state;
      
      const newProfile = { ...state.profile, annualGoal: goal };
      storage.save(PROFILE_STORAGE_KEY, newProfile);
      
      return { profile: newProfile };
    });
  },
}));