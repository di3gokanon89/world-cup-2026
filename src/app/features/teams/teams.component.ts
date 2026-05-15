import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../shared/services/api.service';
import { Team } from '../../shared/models/team.model';

@Component({
  selector: 'app-teams',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-4xl font-bold mb-8 text-slate-800">World Cup 2026 Teams</h1>
      
      <div *ngIf="loading" class="text-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-600 mx-auto"></div>
        <p class="mt-4 text-slate-600">Loading teams...</p>
      </div>

      <div *ngIf="error" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
        {{ error }}
      </div>

      <div *ngIf="!loading && teams.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <div 
          *ngFor="let team of teams" 
          [routerLink]="['/teams', team.id]"
          class="bg-white rounded-xl shadow-md hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer overflow-hidden"
        >
          <div class="bg-gradient-to-br from-sky-500 to-blue-600 p-6">
            <div class="text-6xl mb-2">{{ team.flag || '🏳️' }}</div>
            <h2 class="text-2xl font-bold text-white">{{ team.name }}</h2>
            <p class="text-sky-100">{{ team.countryCode }}</p>
          </div>
          <div class="p-4">
            <div class="flex justify-between items-center mb-2">
              <span class="text-slate-600">Group</span>
              <span class="font-bold text-slate-800">{{ team.group }}</span>
            </div>
            <div class="flex justify-between items-center mb-2">
              <span class="text-slate-600">FIFA Ranking</span>
              <span class="font-bold text-slate-800">#{{ team.fifaRanking || 'N/A' }}</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-slate-600">World Cup Wins</span>
              <span class="font-bold text-slate-800">{{ team.worldCupWins || 0 }}</span>
            </div>
          </div>
        </div>
      </div>

      <div *ngIf="!loading && teams.length === 0" class="text-center py-12">
        <p class="text-slate-600">No teams found. Start by adding teams to the tournament.</p>
      </div>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
  `
})
export class TeamsComponent implements OnInit {
  teams: Team[] = [];
  loading = true;
  error: string | null = null;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadTeams();
  }

  loadTeams(): void {
    this.loading = true;
    this.error = null;
    
    this.apiService.getTeams().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.teams = response.data;
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load teams. Please try again later.';
        this.loading = false;
        console.error('Error loading teams:', err);
      }
    });
  }
}
