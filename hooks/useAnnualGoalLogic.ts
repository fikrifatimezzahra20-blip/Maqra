import { useBooksStore } from '../store/booksStore';
import { useProfileStore } from '../store/profileStore';
import { calculateCompletedBooks } from '../lib/statistics';

export const useAnnualGoalLogic = () => {
  const books = useBooksStore((state) => state.books);
  const completedBooks = calculateCompletedBooks(books);

  const profile = useProfileStore((state) => state.profile);
  const annualGoal = profile?.annualGoal || 12; 

  const rawPercentage = annualGoal > 0 ? (completedBooks / annualGoal) * 100 : 0;
  const percentage = Math.min(Math.round(rawPercentage), 100);

  let subtitle = "Let's get started!";
  if (percentage >= 100) subtitle = "Goal reached! 🎉";
  else if (percentage >= 50) subtitle = "You're on track!";
  else if (percentage > 0) subtitle = "Keep going!";

  return { completedBooks, annualGoal, percentage, subtitle };
};