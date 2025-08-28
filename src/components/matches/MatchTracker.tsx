import React, { useState } from 'react';
import { Match, MatchEvent } from '../../types';
import { Play, Pause, Plus, Clock, Target, Square, RotateCcw } from 'lucide-react';

interface MatchTrackerProps {
  match: Match;
  onUpdateMatch: (match: Match) => void;
  isReferee: boolean;
}

export const MatchTracker: React.FC<MatchTrackerProps> = ({ match, onUpdateMatch, isReferee }) => {
  const [isPlaying, setIsPlaying] = useState(match.status === 'live');
  const [currentTime, setCurrentTime] = useState(0);
  const [showEventForm, setShowEventForm] = useState(false);
  const [newEvent, setNewEvent] = useState({
    type: 'goal' as MatchEvent['type'],
    playerId: '',
    teamId: match.homeTeamId,
    description: '',
  });

  React.useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setCurrentTime(prev => prev + 1);
      }, 60000); // Update every minute for demo purposes
      
      return () => clearInterval(interval);
    }
  }, [isPlaying]);

  const toggleMatch = () => {
    const newStatus = isPlaying ? 'confirmed' : 'live';
    setIsPlaying(!isPlaying);
    
    onUpdateMatch({
      ...match,
      status: newStatus,
    });
  };

  const addEvent = () => {
    const event: MatchEvent = {
      id: `event_${Date.now()}`,
      ...newEvent,
      minute: currentTime,
    };

    const updatedMatch = {
      ...match,
      events: [...match.events, event],
    };

    // Update score if it's a goal
    if (event.type === 'goal') {
      if (event.teamId === match.homeTeamId) {
        updatedMatch.homeScore += 1;
      } else {
        updatedMatch.awayScore += 1;
      }
    }

    onUpdateMatch(updatedMatch);
    setShowEventForm(false);
    setNewEvent({
      type: 'goal',
      playerId: '',
      teamId: match.homeTeamId,
      description: '',
    });
  };

  const getEventIcon = (type: MatchEvent['type']) => {
    switch (type) {
      case 'goal': return <Target className="w-4 h-4 text-green-500" />;
      case 'yellow_card': return <Square className="w-4 h-4 text-yellow-500" />;
      case 'red_card': return <Square className="w-4 h-4 text-red-500" />;
      case 'substitution': return <RotateCcw className="w-4 h-4 text-blue-500" />;
      default: return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="bg-white rounded-xl shadow-lg border border-gray-200">
        {/* Match Header */}
        <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white p-6 rounded-t-xl">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">Team vs Team</h1>
            <div className="text-3xl font-bold mb-2">
              {match.homeScore} - {match.awayScore}
            </div>
            <div className="flex justify-center items-center space-x-4">
              <span className="text-lg">{currentTime}'</span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                match.status === 'live' ? 'bg-red-500' : 'bg-gray-500'
              }`}>
                {match.status.toUpperCase()}
              </span>
            </div>
          </div>
        </div>

        {/* Match Controls - Only for Referees */}
        {isReferee && (
          <div className="p-6 border-b border-gray-200">
            <div className="flex justify-center items-center space-x-4">
              <button
                onClick={toggleMatch}
                className={`flex items-center px-6 py-3 rounded-lg font-medium transition-all ${
                  isPlaying 
                    ? 'bg-red-500 hover:bg-red-600 text-white' 
                    : 'bg-green-500 hover:bg-green-600 text-white'
                }`}
              >
                {isPlaying ? <Pause className="w-5 h-5 mr-2" /> : <Play className="w-5 h-5 mr-2" />}
                {isPlaying ? 'Pause Match' : 'Start Match'}
              </button>
              
              <button
                onClick={() => setShowEventForm(true)}
                className="flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                disabled={!isPlaying}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Event
              </button>
            </div>
          </div>
        )}

        {/* Events Timeline */}
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Match Events</h3>
          
          {match.events.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No events recorded yet</p>
          ) : (
            <div className="space-y-3">
              {match.events.map((event) => (
                <div key={event.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="flex-shrink-0">
                    {getEventIcon(event.type)}
                  </div>
                  <div className="flex-grow">
                    <div className="font-medium text-gray-900">
                      {event.type.replace('_', ' ').toUpperCase()} - {event.minute}'
                    </div>
                    <div className="text-sm text-gray-600">
                      Player ID: {event.playerId}
                      {event.description && ` - ${event.description}`}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Event Form Modal */}
      {showEventForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Add Match Event</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Event Type
                </label>
                <select
                  value={newEvent.type}
                  onChange={(e) => setNewEvent({ ...newEvent, type: e.target.value as MatchEvent['type'] })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="goal">Goal</option>
                  <option value="yellow_card">Yellow Card</option>
                  <option value="red_card">Red Card</option>
                  <option value="substitution">Substitution</option>
                  <option value="injury">Injury</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Team
                </label>
                <select
                  value={newEvent.teamId}
                  onChange={(e) => setNewEvent({ ...newEvent, teamId: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value={match.homeTeamId}>Home Team</option>
                  <option value={match.awayTeamId}>Away Team</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Player ID
                </label>
                <input
                  type="text"
                  value={newEvent.playerId}
                  onChange={(e) => setNewEvent({ ...newEvent, playerId: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Enter player ID"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description (Optional)
                </label>
                <input
                  type="text"
                  value={newEvent.description}
                  onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Additional details"
                />
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowEventForm(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-900"
              >
                Cancel
              </button>
              <button
                onClick={addEvent}
                disabled={!newEvent.playerId}
                className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Add Event
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};