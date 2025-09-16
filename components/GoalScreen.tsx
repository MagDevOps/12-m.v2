import React, { useState, useMemo } from 'react';
import { User, CategoryType, Goal } from '../types';
import { CATEGORY_DETAILS } from '../constants';
import { getWeekNumber, calculateGoalProgressForWeek, addGoalToUser, deleteGoalFromUser } from '../utils';

interface GoalScreenProps {
  user: User;
  categoryType: CategoryType;
  onUpdateUser: (user: User) => void;
  onSelectGoal: (goal: Goal) => void;
  onBack: () => void;
}

const ProgressBar: React.FC<{ progress: number | null, colorClass: string, darkColorClass: string }> = ({ progress, colorClass, darkColorClass }) => (
    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
        <div className={`${colorClass} ${darkColorClass} h-2 rounded-full transition-all duration-500`} style={{ width: `${progress ?? 0}%` }}></div>
    </div>
);

export const GoalScreen: React.FC<GoalScreenProps> = ({ user, categoryType, onUpdateUser, onSelectGoal, onBack }) => {
  const [newGoalName, setNewGoalName] = useState('');
  const categoryDetails = CATEGORY_DETAILS[categoryType];
  const currentWeek = useMemo(() => getWeekNumber(user.startDate, user.totalWeeks), [user.startDate, user.totalWeeks]);

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (newGoalName.trim() === '') return;

    const newGoal: Goal = {
      id: Date.now().toString(),
      name: newGoalName.trim(),
      activities: [],
    };

    onUpdateUser(addGoalToUser(user, categoryType, newGoal));
    setNewGoalName('');
  };

  const handleDeleteGoal = (goalId: string) => {
      if (!window.confirm("Är du säker på att du vill radera detta mål och alla dess aktiviteter?")) return;
      onUpdateUser(deleteGoalFromUser(user, categoryType, goalId));
  }

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 p-4 sm:p-6 lg:p-8 animate-screen">
      <div className="max-w-4xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
            </button>
            <h1 className={`text-3xl font-bold ${categoryDetails.textColor} ${categoryDetails.darkTextColor}`}>{categoryDetails.name}</h1>
          </div>
        </header>

        <div className="space-y-4">
          {user.categories[categoryType].goals.map(goal => {
              const progress = calculateGoalProgressForWeek(goal, currentWeek);
              return (
                <div key={goal.id} className="bg-white dark:bg-slate-800/50 rounded-lg shadow-md p-4 border border-slate-200 dark:border-slate-700">
                    <div className="flex justify-between items-start">
                        <div className="flex-grow cursor-pointer" onClick={() => onSelectGoal(goal)}>
                            <h2 className="font-bold text-lg">{goal.name}</h2>
                            <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">Veckans framsteg: {progress ?? 'N/A'}%</p>
                            <ProgressBar progress={progress} colorClass={categoryDetails.progressBg} darkColorClass={categoryDetails.darkProgressBg} />
                        </div>
                        <button onClick={() => handleDeleteGoal(goal.id)} className="ml-4 text-sm text-red-500 hover:text-red-700 font-semibold">Radera</button>
                    </div>
                </div>
              )
          })}
        </div>

        {user.categories[categoryType].goals.length === 0 && (
            <p className="text-center text-slate-500 dark:text-slate-400 mt-8">Du har inte lagt till några mål i den här kategorin än. Börja med att lägga till ett nedan!</p>
        )}

        <div className="mt-8">
          <form onSubmit={handleAddGoal} className="bg-white dark:bg-slate-800/50 rounded-lg shadow-md p-4 border border-slate-200 dark:border-slate-700 flex gap-4 items-center">
            <input
              type="text"
              value={newGoalName}
              onChange={(e) => setNewGoalName(e.target.value)}
              placeholder="Lägg till ett nytt mål..."
              className="flex-grow px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button type="submit" className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-md transition-colors">
              Lägg till
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};