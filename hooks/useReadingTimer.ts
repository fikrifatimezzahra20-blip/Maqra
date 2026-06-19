import { useState } from 'react';

export const useReadingTimer = () => {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const startTimer = () => {
    // TODO: Implement timer start logic
  };

  const pauseTimer = () => {
    // TODO: Implement timer pause logic
  };

  const stopTimer = () => {
    // TODO: Implement timer stop logic and return total seconds
    return seconds;
  };

  return { seconds, isRunning, startTimer, pauseTimer, stopTimer };
};
