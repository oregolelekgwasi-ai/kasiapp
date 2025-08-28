import React from 'react';
import { Home, Calendar, Users, Trophy, BarChart3, MessageCircle, Wallet } from 'lucide-react';
import { User } from '../../types';

interface NavigationProps {
  user: User;
  currentView: string;
  onViewChange: (view: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ user, currentView, onViewChange }) => {
  const getNavigationItems = () => {
    const baseItems = [
      { id: 'dashboard', label: 'Dashboard', icon: Home },
      { id: 'tournaments', label: 'Tournaments', icon: Trophy },
      { id: 'matches', label: 'Matches', icon: Calendar },
      { id: 'teams', label: 'Teams', icon: Users },
      { id: 'stats', label: 'Statistics', icon: BarChart3 },
      { id: 'communication', label: 'Communication', icon: MessageCircle },
      { id: 'payments', label: 'Payments', icon: Wallet },
    ];

    return baseItems;
  };

  const navigationItems = getNavigationItems();

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-1 overflow-x-auto py-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`flex items-center px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-green-500 text-white'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-4 h-4 mr-2" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};