import React, { useState } from 'react';
import { Tournament, Team } from '../../types';
import { Plus, Calendar, Users, DollarSign, Trophy, MapPin, Clock } from 'lucide-react';

interface TournamentManagerProps {
  tournaments: Tournament[];
  teams: Team[];
  onCreateTournament: (tournament: Omit<Tournament, 'id'>) => void;
  onUpdateTournament: (tournament: Tournament) => void;
  userRole: string;
}

export const TournamentManager: React.FC<TournamentManagerProps> = ({
  tournaments,
  teams,
  onCreateTournament,
  onUpdateTournament,
  userRole,
}) => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedTournament, setSelectedTournament] = useState<string | null>(null);
  const [newTournament, setNewTournament] = useState({
    name: '',
    description: '',
    startDate: '',
    endDate: '',
    entryFee: 0,
    maxTeams: 16,
  });

  const handleCreateTournament = () => {
    const tournament: Omit<Tournament, 'id'> = {
      ...newTournament,
      registeredTeams: [],
      status: 'upcoming',
      createdBy: 'current_user', // In real app, would use actual user ID
    };
    
    onCreateTournament(tournament);
    setShowCreateForm(false);
    setNewTournament({
      name: '',
      description: '',
      startDate: '',
      endDate: '',
      entryFee: 0,
      maxTeams: 16,
    });
  };

  const getStatusColor = (status: Tournament['status']) => {
    switch (status) {
      case 'upcoming': return 'bg-blue-100 text-blue-800';
      case 'active': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tournament Management</h1>
          <p className="text-gray-600 mt-1">Organize and manage community tournaments</p>
        </div>
        
        {(userRole === 'referee' || userRole === 'coach') && (
          <button
            onClick={() => setShowCreateForm(true)}
            className="flex items-center px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Tournament
          </button>
        )}
      </div>

      {/* Tournament Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tournaments.map((tournament) => (
          <div key={tournament.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-semibold text-gray-900">{tournament.name}</h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(tournament.status)}`}>
                  {tournament.status}
                </span>
              </div>
              
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{tournament.description}</p>
              
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  {new Date(tournament.startDate).toLocaleDateString()} - {new Date(tournament.endDate).toLocaleDateString()}
                </div>
                <div className="flex items-center">
                  <Users className="w-4 h-4 mr-2" />
                  {tournament.registeredTeams.length}/{tournament.maxTeams} teams
                </div>
                <div className="flex items-center">
                  <DollarSign className="w-4 h-4 mr-2" />
                  R{tournament.entryFee} entry fee
                </div>
              </div>
              
              {/* Progress Bar */}
              <div className="mt-4">
                <div className="flex justify-between text-xs text-gray-600 mb-1">
                  <span>Registration Progress</span>
                  <span>{Math.round((tournament.registeredTeams.length / tournament.maxTeams) * 100)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-500 h-2 rounded-full transition-all"
                    style={{ width: `${(tournament.registeredTeams.length / tournament.maxTeams) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
            
            <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
              <button
                onClick={() => setSelectedTournament(selectedTournament === tournament.id ? null : tournament.id)}
                className="text-green-600 hover:text-green-700 font-medium text-sm"
              >
                {selectedTournament === tournament.id ? 'Hide Details' : 'View Details'}
              </button>
            </div>
            
            {/* Expanded Details */}
            {selectedTournament === tournament.id && (
              <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
                <h4 className="font-medium text-gray-900 mb-3">Registered Teams</h4>
                {tournament.registeredTeams.length === 0 ? (
                  <p className="text-gray-500 text-sm">No teams registered yet</p>
                ) : (
                  <div className="grid grid-cols-1 gap-2">
                    {tournament.registeredTeams.map((teamId) => {
                      const team = teams.find(t => t.id === teamId);
                      return (
                        <div key={teamId} className="flex items-center justify-between p-2 bg-white rounded border">
                          <span className="text-sm font-medium">{team?.name || 'Unknown Team'}</span>
                          <span className="text-xs text-gray-600">{team?.wins}W-{team?.losses}L-{team?.draws}D</span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {tournaments.length === 0 && (
        <div className="text-center py-12">
          <Trophy className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No tournaments yet</h3>
          <p className="text-gray-600 mb-4">Create your first tournament to get started</p>
          {(userRole === 'referee' || userRole === 'coach') && (
            <button
              onClick={() => setShowCreateForm(true)}
              className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
            >
              Create Tournament
            </button>
          )}
        </div>
      )}

      {/* Create Tournament Modal */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Create New Tournament</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tournament Name
                </label>
                <input
                  type="text"
                  value={newTournament.name}
                  onChange={(e) => setNewTournament({ ...newTournament, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Enter tournament name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={newTournament.description}
                  onChange={(e) => setNewTournament({ ...newTournament, description: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Tournament description"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={newTournament.startDate}
                    onChange={(e) => setNewTournament({ ...newTournament, startDate: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={newTournament.endDate}
                    onChange={(e) => setNewTournament({ ...newTournament, endDate: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Entry Fee (R)
                  </label>
                  <input
                    type="number"
                    value={newTournament.entryFee}
                    onChange={(e) => setNewTournament({ ...newTournament, entryFee: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="0"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Max Teams
                  </label>
                  <select
                    value={newTournament.maxTeams}
                    onChange={(e) => setNewTournament({ ...newTournament, maxTeams: Number(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value={8}>8 teams</option>
                    <option value={16}>16 teams</option>
                    <option value={32}>32 teams</option>
                  </select>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowCreateForm(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-900"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateTournament}
                disabled={!newTournament.name || !newTournament.startDate || !newTournament.endDate}
                className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Create Tournament
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};