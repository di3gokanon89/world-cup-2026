import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../../shared/services/api.service';
import { Match } from '../../shared/models/team.model';

@Component({
  selector: 'app-match-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container mx-auto px-4 py-8">
      <a routerLink="/matches" class="inline-flex items-center text-sky-600 hover:text-sky-700 mb-6">
        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
        </svg>
        Back to Matches
      </a>

      <div *ngIf="loading" class="text-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-600 mx-auto"></div>
        <p class="mt-4 text-slate-600">Loading match details...</p>
      </div>

      <div *ngIf="error" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
        {{ error }}
      </div>

      <div *ngIf="!loading && match" class="bg-white rounded-xl shadow-lg overflow-hidden">
        <div class="bg-gradient-to-br from-slate-700 to-slate-900 p-8">
          <div class="flex items-center justify-between mb-6">
            <span *ngIf="match.stage" class="bg-white/20 text-white px-4 py-2 rounded-full">
              {{ match.stage }}
            </span>
            <span *ngIf="match.status" class="bg-white/20 text-white px-4 py-2 rounded-full">
              {{ match.status }}
            </span>
          </div>

          <div class="flex items-center justify-between">
            <div class="text-center flex-1">
              <div class="text-6xl mb-4">🏳️</div>
              <h2 class="text-3xl font-bold text-white mb-2">{{ match.homeTeamName || 'TBD' }}</h2>
            </div>
            
            <div class="text-center px-8">
              <div class="text-5xl font-bold text-white mb-2">
                {{ match.homeTeamScore ?? '-' }} : {{ match.awayTeamScore ?? '-' }}
              </div>
              <div class="text-slate-300 text-sm">FINAL SCORE</div>
            </div>
            
            <div class="text-center flex-1">
              <div class="text-6xl mb-4">🏳️</div>
              <h2 class="text-3xl font-bold text-white mb-2">{{ match.awayTeamName || 'TBD' }}</h2>
            </div>
          </div>
        </div>

        <div class="p-8">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="bg-slate-50 p-6 rounded-lg">
              <h3 class="text-lg font-bold text-slate-800 mb-4">Match Information</h3>
              <div class="space-y-3">
                <div class="flex justify-between">
                  <span class="text-slate-600">Date</span>
                  <span class="font-medium text-slate-800">{{ match.matchDate | date:'full' }}</span>
                </div>
                <div *ngIf="match.group" class="flex justify-between">
                  <span class="text-slate-600">Group</span>
                  <span class="font-medium text-slate-800">{{ match.group }}</span>
                </div>
                <div *ngIf="match.matchDay" class="flex justify-between">
                  <span class="text-slate-600">Match Day</span>
                  <span class="font-medium text-slate-800">{{ match.matchDay }}</span>
                </div>
                <div *ngIf="match.referee" class="flex justify-between">
                  <span class="text-slate-600">Referee</span>
                  <span class="font-medium text-slate-800">{{ match.referee }}</span>
                </div>
                <div *ngIf="match.attendance" class="flex justify-between">
                  <span class="text-slate-600">Attendance</span>
                  <span class="font-medium text-slate-800">{{ match.attendance?.toLocaleString() }}</span>
                </div>
              </div>
            </div>

            <div class="bg-slate-50 p-6 rounded-lg">
              <h3 class="text-lg font-bold text-slate-800 mb-4">Venue</h3>
              <div class="space-y-3">
                <div class="flex justify-between">
                  <span class="text-slate-600">Stadium</span>
                  <span class="font-medium text-slate-800">{{ match.stadiumName || 'TBD' }}</span>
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
export class MatchDetailComponent implements OnInit {
  match: Match | null = null;
  loading = true;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private apiService: ApiService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadMatch(+id);
    }
  }

  loadMatch(id: number): void {
    this.loading = true;
    this.error = null;
    
    this.apiService.getMatchById(id).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.match = response.data;
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load match details. Please try again later.';
        this.loading = false;
        console.error('Error loading match:', err);
      }
    });
  }
}
