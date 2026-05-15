import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../../shared/services/api.service';
import { Team } from '../../shared/models/team.model';

@Component({
  selector: 'app-team-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container mx-auto px-4 py-8">
      <a routerLink="/teams" class="inline-flex items-center text-sky-600 hover:text-sky-700 mb-6">
        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
        </svg>
        Back to Teams
      </a>

      <div *ngIf="loading" class="text-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-600 mx-auto"></div>
        <p class="mt-4 text-slate-600">Loading team details...</p>
      </div>

      <div *ngIf="error" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
        {{ error }}
      </div>

      <div *ngIf="!loading && team" class="bg-white rounded-xl shadow-lg overflow-hidden">
        <div class="bg-gradient-to-br from-sky-500 to-blue-600 p-8">
          <div class="text-8xl mb-4">{{ team.flag || '🏳️' }}</div>
          <h1 class="text-4xl font-bold text-white mb-2">{{ team.name }}</h1>
          <p class="text-sky-100 text-xl">{{ team.countryCode }}</p>
          <div class="mt-4 flex gap-4">
            <span class="bg-white/20 text-white px-4 py-2 rounded-full">Group {{ team.group }}</span>
            <span *ngIf="team.fifaRanking" class="bg-white/20 text-white px-4 py-2 rounded-full">
              FIFA Ranking #{{ team.fifaRanking }}
            </span>
          </div>
        </div>

        <div class="p-8">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div class="bg-slate-50 p-4 rounded-lg text-center">
              <div class="text-3xl font-bold text-sky-600">{{ team.matchesPlayed || 0 }}</div>
              <div class="text-slate-600">Matches Played</div>
            </div>
            <div class="bg-slate-50 p-4 rounded-lg text-center">
              <div class="text-3xl font-bold text-green-600">{{ team.wins || 0 }}</div>
              <div class="text-slate-600">Wins</div>
            </div>
            <div class="bg-slate-50 p-4 rounded-lg text-center">
              <div class="text-3xl font-bold text-slate-600">{{ team.draws || 0 }}</div>
              <div class="text-slate-600">Draws</div>
            </div>
            <div class="bg-slate-50 p-4 rounded-lg text-center">
              <div class="text-3xl font-bold text-sky-600">{{ team.points || 0 }}</div>
              <div class="text-slate-600">Points</div>
            </div>
          </div>

          <div *ngIf="team.coach" class="mb-6">
            <h2 class="text-xl font-bold text-slate-800 mb-2">Coach</h2>
            <p class="text-slate-600">{{ team.coach }}</p>
          </div>

          <div *ngIf="team.captain" class="mb-6">
            <h2 class="text-xl font-bold text-slate-800 mb-2">Captain</h2>
            <div class="bg-slate-50 p-4 rounded-lg">
              <p class="font-bold text-slate-800">{{ team.captain.name }}</p>
              <p class="text-slate-600">{{ team.captain.position }} - #{{ team.captain.jerseyNumber }}</p>
            </div>
          </div>

          <div *ngIf="team.players && team.players.length > 0">
            <h2 class="text-xl font-bold text-slate-800 mb-4">Squad</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div 
                *ngFor="let player of team.players" 
                class="bg-slate-50 p-4 rounded-lg flex items-center gap-4"
              >
                <div class="w-12 h-12 bg-sky-100 rounded-full flex items-center justify-center text-xl">
                  ⚽
                </div>
                <div>
                  <p class="font-bold text-slate-800">{{ player.name }}</p>
                  <p class="text-sm text-slate-600">{{ player.position }} - #{{ player.jerseyNumber }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
  `
})
export class TeamDetailComponent implements OnInit {
  team: Team | null = null;
  loading = true;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private apiService: ApiService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadTeam(+id);
    }
  }

  loadTeam(id: number): void {
    this.loading = true;
    this.error = null;
    
    this.apiService.getTeamById(id).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.team = response.data;
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load team details. Please try again later.';
        this.loading = false;
        console.error('Error loading team:', err);
      }
    });
  }
}
