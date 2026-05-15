export interface Team {
  id?: number;
  name: string;
  countryCode: string;
  group: string;
  flag?: string;
  coach?: string;
  foundedDate?: string;
  fifaRanking?: number;
  worldCupWins?: number;
  captain?: Player;
  players?: Player[];
  matchesPlayed?: number;
  wins?: number;
  draws?: number;
  losses?: number;
  goalsFor?: number;
  goalsAgainst?: number;
  points?: number;
  goalDifference?: number;
}

export interface Player {
  id?: number;
  name: string;
  position: string;
  jerseyNumber: number;
  dateOfBirth?: string;
  club?: string;
  height?: number;
  weight?: number;
  goals?: number;
  assists?: number;
  appearances?: number;
  isCaptain?: boolean;
  teamId?: number;
}

export interface Match {
  id?: number;
  homeTeamId: number;
  homeTeamName?: string;
  awayTeamId: number;
  awayTeamName?: string;
  matchDate: string;
  stadiumId: number;
  stadiumName?: string;
  stage?: string;
  status?: string;
  homeTeamScore?: number;
  awayTeamScore?: number;
  referee?: string;
  attendance?: number;
  group?: string;
  matchDay?: number;
}

export interface Stadium {
  id?: number;
  name: string;
  city: string;
  country: string;
  capacity: number;
  latitude?: number;
  longitude?: number;
  image?: string;
  matchesScheduled?: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
  timestamp?: string;
}
