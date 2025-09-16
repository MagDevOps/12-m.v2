import React, { useMemo, useEffect } from 'react';
import { User, CategoryType, AchievementId } from '../types';
import { getWeekNumber, calculateWeeklyProgress, getIncompleteActivitiesForWeek, calculateOverallWeeklyProgress } from '../utils';
import { CATEGORY_DETAILS } from '../constants';
import { Achievement, ACHIEVEMENT_DETAILS } from '../achievements';
import { motivationalQuotes } from '../quotes';

interface DashboardProps {
  user: User;
  onSelectCategory: (categoryType: CategoryType) => void;
  onSelectActivity: (categoryType: CategoryType, goalId: string) => void;
  onLogout: () => void;
  onGoToReview: () => void;
  newlyUnlocked: Achievement[];
  onClearNewlyUnlocked: () => void;
}

const ProgressBar: React.FC<{ progress: number | null, colorClass: string, darkColorClass: string }> = ({ progress, colorClass, darkColorClass }) => (
    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
        <div className={`${colorClass} ${darkColorClass} h-2.5 rounded-full`} style={{ width: `${progress ?? 0}%` }}></div>
    </div>
);

const AchievementNotification: React.FC<{ achievement: Achievement, onClose: () => void }> = ({ achievement, onClose }) => {
    const { icon: Icon } = achievement;
    return (
        <div className="fixed bottom-5 right-5 bg-slate-800 border border-yellow-500 text-white p-4 rounded-lg shadow-lg z-50 animate-fadeIn flex items-start gap-4 max-w-sm">
            <div className="flex-shrink-0">
                <Icon className="w-8 h-8 text-yellow-400" />
            </div>
            <div>
                <h3 className="font-bold text-yellow-400">{achievement.name}</h3>
                <p className="text-sm">{achievement.description}</p>
            </div>
            <button onClick={onClose} className="absolute top-2 right-2 text-slate-400 hover:text-white">&times;</button>
        </div>
    );
};

export const Dashboard: React.FC<DashboardProps> = ({ user, onSelectCategory, onSelectActivity, onLogout, onGoToReview, newlyUnlocked, onClearNewlyUnlocked }) => {
    const currentWeek = useMemo(() => getWeekNumber(user.startDate, user.totalWeeks), [user.startDate, user.totalWeeks]);
    const weeklyProgress = useMemo(() => calculateOverallWeeklyProgress(user, currentWeek), [user, currentWeek]);
    const incompleteActivities = useMemo(() => getIncompleteActivitiesForWeek(user, currentWeek), [user, currentWeek]);
    const quote = useMemo(() => motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)], []);

    useEffect(() => {
        if (newlyUnlocked.length > 0) {
            const timer = setTimeout(() => {
                onClearNewlyUnlocked();
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [newlyUnlocked, onClearNewlyUnlocked]);

    const unlockedAchievements = user.achievements.map(id => ACHIEVEMENT_DETAILS[id]);

    return (
        <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 p-4 sm:p-6 lg:p-8 animate-screen">
            <div className="max-w-7xl mx-auto">
                {newlyUnlocked.map((achievement) => (
                    <AchievementNotification key={achievement.id} achievement={achievement} onClose={onClearNewlyUnlocked} />
                ))}

                <header className="flex flex-wrap justify-between items-center mb-6 gap-4">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">Välkommen, {user.name}</h1>
                        <p className="text-slate-500 dark:text-slate-400">Vecka {currentWeek + 1} av {user.totalWeeks}</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <button onClick={onGoToReview} className="px-4 py-2 text-sm font-medium bg-indigo-500 hover:bg-indigo-600 text-white rounded-md transition-colors">Veckoöversyn</button>
                        <button onClick={onLogout} className="px-4 py-2 text-sm font-medium bg-red-500 hover:bg-red-600 text-white rounded-md transition-colors">Logga ut</button>
                    </div>
                </header>

                <div className="mb-6 p-4 bg-white dark:bg-slate-800/50 rounded-lg shadow-md border border-slate-200 dark:border-slate-700">
                    <h2 className="text-lg font-semibold mb-2">Totala Framsteg Denna Vecka: {weeklyProgress ?? 'N/A'}%</h2>
                    <ProgressBar progress={weeklyProgress} colorClass="bg-indigo-500" darkColorClass="dark:bg-indigo-500" />
                </div>
                
                <div className="mb-6 italic text-center text-slate-500 dark:text-slate-400">
                    "{quote}"
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                    {(Object.keys(CATEGORY_DETAILS) as CategoryType[]).map(catType => {
                        const details = CATEGORY_DETAILS[catType];
                        const progress = calculateWeeklyProgress(user, catType, currentWeek);
                        return (
                            <div key={catType}
                                 onClick={() => onSelectCategory(catType)}
                                 className={`p-5 rounded-lg shadow-lg border ${details.borderColor} ${details.darkBorderColor} ${details.color} ${details.darkColor} ${details.hoverColor} ${details.darkHoverColor} cursor-pointer transition-transform transform hover:scale-105`}>
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className={`text-xl font-bold ${details.textColor} ${details.darkTextColor}`}>{details.name}</h3>
                                    <details.icon className={`w-8 h-8 ${details.textColor} ${details.darkTextColor}`} />
                                </div>
                                <p className={`mb-3 font-semibold ${details.textColor} ${details.darkTextColor}`}>{progress !== null ? `${progress}%` : 'Inga mål'}</p>
                                <ProgressBar progress={progress} colorClass={details.progressBg} darkColorClass={details.darkProgressBg} />
                            </div>
                        );
                    })}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 bg-white dark:bg-slate-800/50 rounded-lg shadow-md p-6 border border-slate-200 dark:border-slate-700">
                        <h2 className="text-xl font-bold mb-4">Återstående Aktiviteter Denna Vecka</h2>
                        {incompleteActivities.length > 0 ? (
                            <ul className="space-y-3 max-h-96 overflow-y-auto pr-2">
                                {incompleteActivities.map(({ activity, goalName, categoryType, goalId }) => (
                                    <li key={activity.id} onClick={() => onSelectActivity(categoryType, goalId)} className="p-3 bg-slate-100 dark:bg-slate-700/50 rounded-md cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700">
                                        <p className="font-semibold">{activity.name}</p>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">{CATEGORY_DETAILS[categoryType].name} - {goalName}</p>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-slate-500 dark:text-slate-400">Bra jobbat! Inga återstående aktiviteter denna vecka.</p>
                        )}
                    </div>
                    <div className="bg-white dark:bg-slate-800/50 rounded-lg shadow-md p-6 border border-slate-200 dark:border-slate-700">
                        <h2 className="text-xl font-bold mb-4">Prestationer</h2>
                        {unlockedAchievements.length > 0 ? (
                            <ul className="space-y-4">
                                {unlockedAchievements.map(ach => (
                                    <li key={ach.id} className="flex items-center gap-4" title={ach.description}>
                                        <ach.icon className="w-8 h-8 text-yellow-500" />
                                        <span className="font-semibold">{ach.name}</span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-slate-500 dark:text-slate-400">Fortsätt kämpa för att låsa upp prestationer!</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
