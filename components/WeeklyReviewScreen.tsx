import React, { useState, useMemo } from 'react';
import { User, WeeklyReview } from '../types';
import { getWeekNumber } from '../utils';

interface WeeklyReviewScreenProps {
  user: User;
  onUpdateUser: (user: User) => void;
  onBack: () => void;
}

export const WeeklyReviewScreen: React.FC<WeeklyReviewScreenProps> = ({ user, onUpdateUser, onBack }) => {
  const currentWeek = useMemo(() => getWeekNumber(user.startDate, user.totalWeeks), [user.startDate, user.totalWeeks]);
  
  const existingReview = user.weeklyReviews.find(r => r.weekNumber === currentWeek);
  
  const [wentWell, setWentWell] = useState(existingReview?.wentWell || '');
  const [couldBeImproved, setCouldBeImproved] = useState(existingReview?.couldBeImproved || '');

  const handleSaveReview = () => {
    const newReview: WeeklyReview = {
      weekNumber: currentWeek,
      wentWell,
      couldBeImproved,
    };
    
    const otherReviews = user.weeklyReviews.filter(r => r.weekNumber !== currentWeek);
    
    const updatedUser = {
      ...user,
      weeklyReviews: [...otherReviews, newReview],
    };
    
    onUpdateUser(updatedUser);
    onBack();
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 p-4 sm:p-6 lg:p-8 animate-screen">
      <div className="max-w-4xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
            </button>
            <h1 className="text-3xl font-bold">Veckoöversyn - Vecka {currentWeek + 1}</h1>
          </div>
        </header>

        <div className="bg-white dark:bg-slate-800/50 rounded-lg shadow-md p-6 border border-slate-200 dark:border-slate-700 space-y-6">
            <div>
                <label htmlFor="wentWell" className="block text-xl font-semibold mb-2">Vad gick bra?</label>
                <textarea
                    id="wentWell"
                    value={wentWell}
                    onChange={(e) => setWentWell(e.target.value)}
                    placeholder="Reflektera över dina framgångar och vad som fungerade den här veckan..."
                    rows={6}
                    className="w-full p-3 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                />
            </div>

            <div>
                <label htmlFor="couldBeImproved" className="block text-xl font-semibold mb-2">Vad kan förbättras?</label>
                <textarea
                    id="couldBeImproved"
                    value={couldBeImproved}
                    onChange={(e) => setCouldBeImproved(e.target.value)}
                    placeholder="Identifiera hinder, lärdomar och vad du kan göra annorlunda nästa vecka..."
                    rows={6}
                    className="w-full p-3 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
            </div>

            <div className="text-right">
                <button 
                    onClick={handleSaveReview}
                    className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-md transition-colors"
                >
                    Spara översyn
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};
