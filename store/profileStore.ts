import { create } from 'zustand';
import { UserProfile } from '../types/User';

interface ProfileState {
  profile: UserProfile | null;
  updateProfile: (updates: Partial<UserProfile>) => void;
  updateGoal: (goal: number) => void;
}

export const useProfileStore = create<ProfileState>((set) => ({
  profile: null,
  updateProfile: (updates) => {
    // TODO: Implement updateProfile logic (user data, profile photo)
  },
  updateGoal: (goal) => {
    // TODO: Implement updateGoal logic
  },
}));
