import { useState, useEffect } from 'react';
import { useSessionsStore } from '../store/sessionsStore';

export const useStreak = () => {
  const [streak, setStreak] = useState(0);
  
  const sessions = useSessionsStore((state) => state.sessions);

  const updateStreak = () => {
    if (!sessions || sessions.length === 0) {
      setStreak(0);
      return;
    }

    const dateStrings = sessions.map((session) => {
      const date = new Date(session.startTime); 
      return date.toISOString().split('T')[0]; 
    });

    const uniqueDates = [...new Set(dateStrings)].sort((a, b) => {
      return new Date(b).getTime() - new Date(a).getTime(); 
    });

    let currentStreak = 0;
    let currentDate = new Date();
    
    for (let i = 0; i < uniqueDates.length; i++) {
      const sessionDateStr = uniqueDates[i];
      const checkDateStr = currentDate.toISOString().split('T')[0];

      if (sessionDateStr === checkDateStr) {
        currentStreak++;
        currentDate.setDate(currentDate.getDate() - 1); 
      } 
      else if (i === 0) {
         currentDate.setDate(currentDate.getDate() - 1);
         const yesterdayStr = currentDate.toISOString().split('T')[0];
         
         if (sessionDateStr === yesterdayStr) {
           currentStreak++;
           currentDate.setDate(currentDate.getDate() - 1); 
         } else {
           break;
         }
      } 
      else {
         break;
      }
    }

    setStreak(currentStreak);
  };

  useEffect(() => {
    updateStreak();
  }, [sessions]);

  return { streak, updateStreak };
};