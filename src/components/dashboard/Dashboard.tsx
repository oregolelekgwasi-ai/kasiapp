import React from 'react';
import { User, Match, Tournament, Notification } from '../../types';
import { Calendar, Clock, MapPin, Trophy, AlertCircle, CheckCircle } from 'lucide-react';

interface DashboardProps {
  user: User;
  matches: Match[];
  tournaments: Tournament[];
  notifications: Notification[];
}

export const Dashboard: React.FC<DashboardProps> = ({ 
  user, 
  matches, 
  tournaments, 
  notifications 
}) => {
  const upcomingMatches = matches.filter(match => 
    match.status === 'scheduled' || match.status === 'confirmed'
  ).slice(0, 3);

  const activeTournaments = tournaments.filter(t => t.status === 'active').slice(0, 2);
  const recentNotifications = notifications.filter(n => !n.read).slice(0, 3);

  const getWelcomeMessage = () => {
    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
    return `${greeting}, ${user.name}!`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'text-green-600 bg-green-100';
      case 'scheduled': return 'text-yellow-600 bg-yellow-100';
      case 'live': return 'text-red-600 bg-red-100';
      case 'pending': return 'text-orange-600 bg-orange-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl p-6 text-white mb-8">
        <h1 className="text-2xl font-bold mb-2">{getWelcomeMessage()}</h1>
        <p className="opacity-90 capitalize">
          Welcome back to your {user.role} dashboard
          {!user.verified && (
            <span className="ml-2 bg-yellow-500 text-yellow-900 px-2 py-1 rounded text-xs font-medium">
              Verification Pending
            </span>
          )}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming Matches */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
              <Calendar className="w-5 h-5 mr-2 text-green-500" />
              Upcoming Matches
            </h2>
            
            {upcomingMatches.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No upcoming matches</p>
            ) : (
              <div className="space-y-4">
                {upcomingMatches.map((match) => (
                  <div key={match.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-2">
                      <div className="font-medium text-gray-900">
                        Team vs Team {/* In real app, would resolve team names */}
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(match.status)}`}>
                        {match.status}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {new Date(match.date).toLocaleDateString()}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {match.time}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {match.venue}
                      </div>
                    </div>
                    
                    {match.paymentStatus === 'pending' && (
                      <div className="mt-2 flex items-center text-sm text-orange-600">
                        <AlertCircle className="w-4 h-4 mr-1" />
                        Payment required
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Active Tournaments */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Trophy className="w-5 h-5 mr-2 text-yellow-500" />
              Active Tournaments
            </h3>
            
            {activeTournaments.length === 0 ? (
              <p className="text-gray-500 text-sm">No active tournaments</p>
            ) : (
              <div className="space-y-3">
                {activeTournaments.map((tournament) => (
                  <div key={tournament.id} className="border-l-4 border-green-500 pl-4">
                    <div className="font-medium text-gray-900 text-sm">{tournament.name}</div>
                    <div className="text-xs text-gray-600">
                      {tournament.registeredTeams.length}/{tournament.maxTeams} teams
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Notifications */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <AlertCircle className="w-5 h-5 mr-2 text-blue-500" />
              Recent Notifications
            </h3>
            
            {recentNotifications.length === 0 ? (
              <p className="text-gray-500 text-sm">No new notifications</p>
            ) : (
              <div className="space-y-3">
                {recentNotifications.map((notification) => (
                  <div key={notification.id} className="border-l-4 border-blue-500 pl-4">
                    <div className="font-medium text-gray-900 text-sm">{notification.title}</div>
                    <div className="text-xs text-gray-600 mt-1">{notification.message}</div>
                    <div className="text-xs text-gray-500 mt-1">
                      {new Date(notification.timestamp).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-500">{tournaments.length}</div>
                <div className="text-xs text-gray-600">Tournaments</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-500">{matches.length}</div>
                <div className="text-xs text-gray-600">Matches</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};