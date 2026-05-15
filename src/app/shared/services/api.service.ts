import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse, Team, Match, Stadium, Player } from '../models/team.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // Teams
  getTeams(): Observable<ApiResponse<Team[]>> {
    return this.http.get<ApiResponse<Team[]>>(`${this.apiUrl}/teams`);
  }

  getTeamById(id: number): Observable<ApiResponse<Team>> {
    return this.http.get<ApiResponse<Team>>(`${this.apiUrl}/teams/${id}`);
  }

  getTeamByCountryCode(countryCode: string): Observable<ApiResponse<Team>> {
    return this.http.get<ApiResponse<Team>>(`${this.apiUrl}/teams/country/${countryCode}`);
  }

  getTeamsByGroup(group: string): Observable<ApiResponse<Team[]>> {
    return this.http.get<ApiResponse<Team[]>>(`${this.apiUrl}/teams/group/${group}`);
  }

  getStandingsByGroup(group: string): Observable<ApiResponse<Team[]>> {
    return this.http.get<ApiResponse<Team[]>>(`${this.apiUrl}/teams/group/${group}/standings`);
  }

  // Matches
  getMatches(): Observable<ApiResponse<Match[]>> {
    return this.http.get<ApiResponse<Match[]>>(`${this.apiUrl}/matches`);
  }

  getMatchById(id: number): Observable<ApiResponse<Match>> {
    return this.http.get<ApiResponse<Match>>(`${this.apiUrl}/matches/${id}`);
  }

  getMatchesByStatus(status: string): Observable<ApiResponse<Match[]>> {
    return this.http.get<ApiResponse<Match[]>>(`${this.apiUrl}/matches/status/${status}`);
  }

  getMatchesByStage(stage: string): Observable<ApiResponse<Match[]>> {
    return this.http.get<ApiResponse<Match[]>>(`${this.apiUrl}/matches/stage/${stage}`);
  }

  getMatchesByGroup(group: string): Observable<ApiResponse<Match[]>> {
    return this.http.get<ApiResponse<Match[]>>(`${this.apiUrl}/matches/group/${group}`);
  }

  getMatchesByTeam(teamId: number): Observable<ApiResponse<Match[]>> {
    return this.http.get<ApiResponse<Match[]>>(`${this.apiUrl}/matches/team/${teamId}`);
  }

  // Stadiums
  getStadiums(): Observable<ApiResponse<Stadium[]>> {
    return this.http.get<ApiResponse<Stadium[]>>(`${this.apiUrl}/stadiums`);
  }

  getStadiumById(id: number): Observable<ApiResponse<Stadium>> {
    return this.http.get<ApiResponse<Stadium>>(`${this.apiUrl}/stadiums/${id}`);
  }

  getStadiumsByCity(city: string): Observable<ApiResponse<Stadium[]>> {
    return this.http.get<ApiResponse<Stadium[]>>(`${this.apiUrl}/stadiums/city/${city}`);
  }

  // Players
  getPlayers(): Observable<ApiResponse<Player[]>> {
    return this.http.get<ApiResponse<Player[]>>(`${this.apiUrl}/players`);
  }

  getPlayersByTeam(teamId: number): Observable<ApiResponse<Player[]>> {
    return this.http.get<ApiResponse<Player[]>>(`${this.apiUrl}/players/team/${teamId}`);
  }
}
