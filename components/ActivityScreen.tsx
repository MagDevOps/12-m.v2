import React, { useState, useMemo } from 'react';
import { User, CategoryType, Goal, Activity } from '../types';
import { getWeekNumber, updateGoalInUser } from '../utils';
import { CATEGORY_DETAILS } from '../constants';

interface ActivityScreenProps {
  user: User;
  categoryType: CategoryType;
  goal: Goal;
  onUpdateUser: (user: User) => void;
  onBack: () => void;
}

export const ActivityScreen: React.FC<ActivityScreenProps> = ({ user, categoryType, goal, onUpdateUser, onBack }) => {
  const [newActivityName, setNewActivityName] = useState('');
  const currentWeek = useMemo(() => getWeekNumber(user.startDate, user.totalWeeks), [user.startDate, user.totalWeeks]);
  const categoryDetails = CATEGORY_DETAILS[categoryType];

  const handleAddActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (newActivityName.trim() === '') return;

    const newActivity: Activity = {
      id: Date.now().toString(),
      name: newActivityName.trim(),
      completed: Array(user.totalWeeks).fill(false),
    };

    const updatedGoal = {
      ...goal,
      activities: [...goal.activities, newActivity],
    };

    onUpdateUser(updateGoalInUser(user, categoryType, updatedGoal));
    setNewActivityName('');
  };

  const handleToggleActivity = (activityId: string, weekIndex: number) => {
    const updatedActivities = goal.activities.map(activity => {
      if (activity.id === activityId) {
        const updatedCompleted = [...activity.completed];
        updatedCompleted[weekIndex] = !updatedCompleted[weekIndex];
        return { ...activity, completed: updatedCompleted };
      }
      return activity;
    });

    const updatedGoal = { ...goal, activities: updatedActivities };
    onUpdateUser(updateGoalInUser(user, categoryType, updatedGoal));
  };
  
  const handleDeleteActivity = (activityId: string) => {
    if (!window.confirm("Är du säker på att du vill radera denna aktivitet?")) return;

    const updatedActivities = goal.activities.filter(a => a.id !== activityId);
    const updatedGoal = { ...goal, activities: updatedActivities };
    onUpdateUser(updateGoalInUser(user, categoryType, updatedGoal));
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 p-4 sm:p-6 lg:p-8 animate-screen">
      <div className="max-w-4xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
             <button onClick={onBack} className="text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
            </button>
            <div>
              <h1 className="text-3xl font-bold">{goal.name}</h1>
              <p className={`font-semibold ${categoryDetails.textColor} ${categoryDetails.darkTextColor}`}>{categoryDetails.name}</p>
            </div>
          </div>
        </header>

        <div className="bg-white dark:bg-slate-800/50 rounded-lg shadow-md p-6 border border-slate-200 dark:border-slate-700">
            <h2 className="text-xl font-bold mb-4">Aktiviteter för Vecka {currentWeek + 1}</h2>
            <div className="space-y-3">
            {goal.activities.map(activity => (
                <div key={activity.id} className="flex items-center justify-between p-3 bg-slate-100 dark:bg-slate-700/50 rounded-md">
                <label className="flex items-center gap-3 cursor-pointer flex-grow">
                    <input
                    type="checkbox"
                    checked={activity.completed[currentWeek]}
                    onChange={() => handleToggleActivity(activity.id, currentWeek)}
                    className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className={activity.completed[currentWeek] ? 'line-through text-slate-500 dark:text-slate-400' : ''}>
                    {activity.name}
                    </span>
                </label>
                <button onClick={() => handleDeleteActivity(activity.id)} className="ml-4 text-sm text-red-500 hover:text-red-700 font-semibold">Radera</button>
                </div>
            ))}
            </div>
            {goal.activities.length === 0 && (
                <p className="text-center text-slate-500 dark:text-slate-400 my-4">Inga aktiviteter har lagts till för detta mål än. Lägg till en nedan.</p>
            )}
        </div>

        <div className="mt-8">
          <form onSubmit={handleAddActivity} className="bg-white dark:bg-slate-800/50 rounded-lg shadow-md p-4 border border-slate-200 dark:border-slate-700 flex gap-4 items-center">
            <input
              type="text"
              value={newActivityName}
              onChange={(e) => setNewActivityName(e.target.value)}
              placeholder="Lägg till en ny aktivitet..."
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