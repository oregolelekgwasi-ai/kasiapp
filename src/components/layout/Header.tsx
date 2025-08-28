import React from 'react';
import { Bell, User, LogOut, Settings } from 'lucide-react';
import { User as UserType } from '../../types';

interface HeaderProps {
  user: UserType;
  notifications: number;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({ user, notifications, onLogout }) => {
  const getRoleColor = (role: UserType['role']) => {
    switch (role) {
      case 'player': return 'bg-green-500';
      case 'coach': return 'bg-blue-500';
      case 'referee': return 'bg-yellow-500';
      case 'fan': return 'bg-red-500';
      case 'sponsor': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-gray-900">TournamentApp</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="relative p-2 text-gray-600 hover:text-gray-900">
              <Bell className="w-5 h-5" />
              {notifications > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {notifications}
                </span>
              )}
            </button>
            
            <div className="flex items-center space-x-3">
              <div className={`w-8 h-8 rounded-full ${getRoleColor(user.role)} flex items-center justify-center`}>
                <User className="w-4 h-4 text-white" />
              </div>
              
              <div className="hidden sm:block">
                <div className="text-sm font-medium text-gray-900">{user.name}</div>
                <div className="text-xs text-gray-500 capitalize flex items-center">
                  {user.role}
                  {user.verified && (
                    <span className="ml-1 w-3 h-3 bg-green-500 rounded-full flex items-center justify-center">
                      <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                    </span>
                  )}
                </div>
              </div>
              
              <div className="relative group">
                <button className="p-2 text-gray-600 hover:text-gray-900">
                  <Settings className="w-4 h-4" />
                </button>
                
                <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <button
                    onClick={onLogout}
                    className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};