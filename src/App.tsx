import React, { useState } from 'react';
import { AuthForm } from './components/auth/AuthForm';
import { Header } from './components/layout/Header';
import { Navigation } from './components/layout/Navigation';
import { Dashboard } from './components/dashboard/Dashboard';
import { TournamentManager } from './components/tournaments/TournamentManager';
import { MatchTracker } from './components/matches/MatchTracker';
import { PaymentSystem } from './components/payments/PaymentSystem';
import { useAuth } from './hooks/useAuth';
import { useLocalStorage } from './hooks/useLocalStorage';
import { 
  mockTeams, 
  mockTournaments, 
  mockMatches, 
  mockNotifications 
} from './data/mockData';
import { Tournament, Match, Team, Notification } from './types';

function App() {
  const { user, loading, login, register, logout } = useAuth();
  const [currentView, setCurrentView] = useState('dashboard');
  
  // Local state management with localStorage persistence
  const [tournaments, setTournaments] = useLocalStorage<Tournament[]>('tournaments', mockTournaments);
  const [matches, setMatches] = useLocalStorage<Match[]>('matches', mockMatches);
  const [teams] = useLocalStorage<Team[]>('teams', mockTeams);
  const [notifications] = useLocalStorage<Notification[]>('notifications', mockNotifications);

  const handleCreateTournament = (newTournament: Omit<Tournament, 'id'>) => {
    const tournament: Tournament = {
      ...newTournament,
      id: `tournament_${Date.now()}`,
    };
    setTournaments([...tournaments, tournament]);
  };

  const handleUpdateTournament = (updatedTournament: Tournament) => {
    setTournaments(tournaments.map(t => 
      t.id === updatedTournament.id ? updatedTournament : t
    ));
  };

  const handleUpdateMatch = (updatedMatch: Match) => {
    setMatches(matches.map(m => 
      m.id === updatedMatch.id ? updatedMatch : m
    ));
  };

  const handleProcessPayment = (id: string, amount: number, type: 'tournament' | 'match') => {
    if (type === 'match') {
      setMatches(matches.map(m => 
        m.id === id ? { ...m, paymentStatus: 'confirmed' } : m
      ));
    }
    // For tournaments, payment would be handled differently
    console.log(`Processed payment: ${id}, ${amount}, ${type}`);
  };

  const renderCurrentView = () => {
    if (!user) return null;

    switch (currentView) {
      case 'dashboard':
        return (
          <Dashboard
            user={user}
            matches={matches}
            tournaments={tournaments}
            notifications={notifications}
          />
        );
      case 'tournaments':
        return (
          <TournamentManager
            tournaments={tournaments}
            teams={teams}
            onCreateTournament={handleCreateTournament}
            onUpdateTournament={handleUpdateTournament}
            userRole={user.role}
          />
        );
      case 'matches':
        const liveMatch = matches.find(m => m.status === 'live');
        if (liveMatch && user.role === 'referee') {
          return (
            <MatchTracker
              match={liveMatch}
              onUpdateMatch={handleUpdateMatch}
              isReferee={true}
            />
          );
        }
        return (
          <div className="max-w-4xl mx-auto px-4 py-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Matches</h1>
            <div className="grid gap-4">
              {matches.map((match) => (
                <div key={match.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-semibold">Team vs Team</h3>
                      <p className="text-sm text-gray-600">{match.venue} • {match.date} at {match.time}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold">{match.homeScore} - {match.awayScore}</div>
                      <span className={`px-2 py-1 rounded text-xs ${
                        match.status === 'live' ? 'bg-red-100 text-red-800' : 
                        match.status === 'completed' ? 'bg-green-100 text-green-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {match.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'teams':
        return (
          <div className="max-w-6xl mx-auto px-4 py-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Teams</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {teams.map((team) => (
                <div key={team.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{team.name}</h3>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div className="text-center">
                      <div className="text-lg font-bold text-green-600">{team.wins}</div>
                      <div className="text-gray-600">Wins</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-gray-600">{team.draws}</div>
                      <div className="text-gray-600">Draws</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-red-600">{team.losses}</div>
                      <div className="text-gray-600">Losses</div>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Goals For: {team.goalsFor}</span>
                      <span>Goals Against: {team.goalsAgainst}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'stats':
        return (
          <div className="max-w-4xl mx-auto px-4 py-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Statistics</h1>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h2 className="text-lg font-semibold mb-4">Tournament Overview</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">{tournaments.length}</div>
                  <div className="text-gray-600">Total Tournaments</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">{matches.length}</div>
                  <div className="text-gray-600">Total Matches</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600">{teams.length}</div>
                  <div className="text-gray-600">Registered Teams</div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'communication':
        return (
          <div className="max-w-4xl mx-auto px-4 py-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Communication Hub</h1>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h2 className="text-lg font-semibold mb-4">Notifications</h2>
              <div className="space-y-3">
                {notifications.map((notification) => (
                  <div key={notification.id} className={`p-4 rounded-lg border-l-4 ${
                    notification.type === 'match_reminder' ? 'border-blue-500 bg-blue-50' :
                    notification.type === 'payment_due' ? 'border-orange-500 bg-orange-50' :
                    notification.type === 'weather_alert' ? 'border-yellow-500 bg-yellow-50' :
                    'border-gray-500 bg-gray-50'
                  }`}>
                    <h3 className="font-medium text-gray-900">{notification.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                    <p className="text-xs text-gray-500 mt-2">
                      {new Date(notification.timestamp).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case 'payments':
        return (
          <PaymentSystem
            tournaments={tournaments}
            matches={matches}
            onProcessPayment={handleProcessPayment}
          />
        );
      default:
        return (
          <Dashboard
            user={user}
            matches={matches}
            tournaments={tournaments}
            notifications={notifications}
          />
        );
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-500"></div>
      </div>
    );
  }

  if (!user) {
    return <AuthForm onLogin={login} onRegister={register} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        user={user} 
        notifications={notifications.filter(n => !n.read).length} 
        onLogout={logout} 
      />
      <Navigation 
        user={user} 
        currentView={currentView} 
        onViewChange={setCurrentView} 
      />
      <main>
        {renderCurrentView()}
      </main>
    </div>
  );
}

export default App;