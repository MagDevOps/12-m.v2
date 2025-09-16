import React, { useState } from 'react';
import { User } from '../types';

interface UserLoginScreenProps {
  users: User[];
  onAddUser: (name: string, startDate: Date, totalWeeks: number) => void;
  onSelectUser: (user: User) => void;
  onDeleteUser: (userId: string) => void;
}

export const UserLoginScreen: React.FC<UserLoginScreenProps> = ({ users, onAddUser, onSelectUser, onDeleteUser }) => {
  const [newUserName, setNewUserName] = useState('');
  const [totalWeeks, setTotalWeeks] = useState(12);

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (newUserName.trim()) {
      onAddUser(newUserName.trim(), new Date(), totalWeeks);
      setNewUserName('');
    }
  };

  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-slate-50 dark:bg-slate-900 p-4 animate-screen">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-slate-800 dark:text-slate-100">12+M</h1>
          <p className="text-slate-500 dark:text-slate-400">Your 12 Week Year Planner</p>
        </div>

        <div className="bg-white dark:bg-slate-800/50 rounded-lg shadow-xl p-6 border border-slate-200 dark:border-slate-700">
          <h2 className="text-xl font-semibold mb-4 text-center">Välj Användare</h2>
          <div className="space-y-3 max-h-48 overflow-y-auto pr-2">
            {users.length > 0 ? (
              users.map(user => (
                <div key={user.id} className="flex items-center justify-between bg-slate-100 dark:bg-slate-700/50 p-3 rounded-md">
                  <span className="font-medium">{user.name}</span>
                  <div className="flex items-center gap-2">
                    <button onClick={() => onSelectUser(user)} className="px-3 py-1 text-sm bg-blue-500 hover:bg-blue-600 text-white rounded-md transition-colors">Välj</button>
                    <button onClick={() => onDeleteUser(user.id)} className="px-3 py-1 text-sm bg-red-500 hover:bg-red-600 text-white rounded-md transition-colors">X</button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-slate-500 dark:text-slate-400 text-sm">Inga användare hittades. Skapa en ny.</p>
            )}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800/50 rounded-lg shadow-xl p-6 mt-6 border border-slate-200 dark:border-slate-700">
            <h2 className="text-xl font-semibold mb-4 text-center">Skapa Ny Användare</h2>
            <form onSubmit={handleAddUser} className="space-y-4">
            <div>
                <label htmlFor="username" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">Namn</label>
                <input
                id="username"
                type="text"
                value={newUserName}
                onChange={(e) => setNewUserName(e.target.value)}
                placeholder="Ditt namn"
                className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
                />
            </div>
            <div>
                <label htmlFor="weeks" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">Antal Veckor</label>
                <input
                id="weeks"
                type="number"
                value={totalWeeks}
                onChange={(e) => setTotalWeeks(parseInt(e.target.value, 10))}
                className="w-full px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                min="1"
                max="52"
                required
                />
            </div>
            <button type="submit" className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-md transition-colors">
                Skapa och Starta
            </button>
            </form>
        </div>
      </div>
    </main>
  );
};
