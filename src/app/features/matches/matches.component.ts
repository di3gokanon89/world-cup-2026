import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../shared/services/api.service';
import { Match } from '../../shared/models/team.model';

@Component({
  selector: 'app-matches',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-4xl font-bold mb-8 text-slate-800">World Cup 2026 Matches</h1>
      
      <div *ngIf="loading" class="text-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-600 mx-auto"></div>
        <p class="mt-4 text-slate-600">Loading matches...</p>
      </div>

      <div *ngIf="error" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
        {{ error }}
      </div>

      <div *ngIf="!loading && matches.length > 0" class="space-y-4">
        <div 
          *ngFor="let match of matches" 
          [routerLink]="['/matches', match.id]"
          class="bg-white rounded-xl shadow-md hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer p-6"
        >
          <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div class="flex-1">
              <div class="flex items-center justify-between mb-4">
                <div class="text-center flex-1">
                  <div class="text-4xl mb-2">🏳️</div>
                  <h3 class="text-xl font-bold text-slate-800">{{ match.homeTeamName || 'TBD' }}</h3>
                </div>
                <div class="text-3xl font-bold text-slate-400 px-4">VS</div>
                <div class="text-center flex-1">
                  <div class="text-4xl mb-2">🏳️</div>
                  <h3 class="text-xl font-bold text-slate-800">{{ match.awayTeamName || 'TBD' }}</h3>
                </div>
              </div>
              
              <div class="flex items-center justify-center gap-6 text-sm text-slate-600">
                <span *ngIf="match.stage" class="bg-sky-100 text-sky-700 px-3 py-1 rounded-full">
                  {{ match.stage }}
                </span>
                <span *ngIf="match.group" class="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                  Group {{ match.group }}
                </span>
                <span *ngIf="match.status" class="bg-slate-100 text-slate-700 px-3 py-1 rounded-full">
                  {{ match.status }}
                </span>
              </div>
            </div>
            
            <div class="text-right">
              <div class="text-lg font-bold text-slate-800 mb-1">
                {{ match.homeTeamScore ?? '-' }} - {{ match.awayTeamScore ?? '-' }}
              </div>
              <div class="text-sm text-slate-600">
                {{ match.stadiumName || 'TBD' }}
              </div>
              <div class="text-xs text-slate-500 mt-1">
                {{ match.matchDate | date:'medium' }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div *ngIf="!loading && matches.length === 0" class="text-center py-12">
        <p class="text-slate-600">No matches found. Check back later for the schedule.</p>
      </div>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
  `
})
export class MatchesComponent implements OnInit {
  matches: Match[] = [];
  loading = true;
  error: string | null = null;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadMatches();
  }

  loadMatches(): void {
    this.loading = true;
    this.error = null;
    
    this.apiService.getMatches().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.matches = response.data;
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load matches. Please try again later.';
        this.loading = false;
        console.error('Error loading matches:', err);
      }
    });
  }
}
