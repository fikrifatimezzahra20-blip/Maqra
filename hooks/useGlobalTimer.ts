import { useEffect } from 'react';
import { useTimerStore } from '../store/timerStore';

export const useGlobalTimer = () => {
  const { isActive, tick } = useTimerStore();

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isActive) {
      interval = setInterval(tick, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive]);
};