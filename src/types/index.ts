export type UserRole = 'player' | 'coach' | 'referee' | 'fan' | 'sponsor';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  verified: boolean;
  teamId?: string;
}

export interface Team {
  id: string;
  name: string;
  logo?: string;
  players: string[];
  coachId: string;
  wins: number;
  losses: number;
  draws: number;
  goalsFor: number;
  goalsAgainst: number;
}

export interface Tournament {
  id: string;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  entryFee: number;
  maxTeams: number;
  registeredTeams: string[];
  status: 'upcoming' | 'active' | 'completed';
  createdBy: string;
}

export interface Match {
  id: string;
  tournamentId: string;
  homeTeamId: string;
  awayTeamId: string;
  date: string;
  time: string;
  venue: string;
  refereeId?: string;
  status: 'scheduled' | 'confirmed' | 'live' | 'completed' | 'cancelled';
  homeScore: number;
  awayScore: number;
  events: MatchEvent[];
  paymentStatus: 'pending' | 'confirmed' | 'failed';
}

export interface MatchEvent {
  id: string;
  type: 'goal' | 'yellow_card' | 'red_card' | 'substitution' | 'injury';
  playerId: string;
  teamId: string;
  minute: number;
  description?: string;
}

export interface PlayerStats {
  playerId: string;
  goals: number;
  assists: number;
  matchesPlayed: number;
  yellowCards: number;
  redCards: number;
}

export interface Venue {
  id: string;
  name: string;
  address: string;
  capacity: number;
  images: string[];
  approved: boolean;
  equipment: {
    nets: boolean;
    balls: boolean;
    posts: boolean;
  };
}

export interface Notification {
  id: string;
  type: 'match_reminder' | 'payment_due' | 'equipment_check' | 'weather_alert';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  userId: string;
}</parameter>