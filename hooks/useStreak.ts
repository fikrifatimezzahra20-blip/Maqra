import { useState } from 'react';

export const useStreak = () => {
  const [streak, setStreak] = useState(0);

  const updateStreak = () => {
    // TODO: Implement streak calculation logic (depends on sessions)
  };

  return { streak, updateStreak };
};
