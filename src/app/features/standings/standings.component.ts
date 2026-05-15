import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../shared/services/api.service';
import { Team } from '../../shared/models/team.model';

@Component({
  selector: 'app-standings',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-4xl font-bold mb-8 text-slate-800">Group Standings</h1>
      
      <div *ngIf="loading" class="text-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-600 mx-auto"></div>
        <p class="mt-4 text-slate-600">Loading standings...</p>
      </div>

      <div *ngIf="error" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
        {{ error }}
      </div>

      <div *ngIf="!loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div *ngFor="let group of groups" class="bg-white rounded-xl shadow-md overflow-hidden">
          <div class="bg-gradient-to-r from-sky-500 to-blue-600 p-4">
            <h2 class="text-2xl font-bold text-white">Group {{ group }}</h2>
          </div>
          <div class="p-4">
            <table class="w-full text-sm">
              <thead>
                <tr class="border-b border-slate-200">
                  <th class="text-left py-2 text-slate-600">#</th>
                  <th class="text-left py-2 text-slate-600">Team</th>
                  <th class="text-center py-2 text-slate-600">P</th>
                  <th class="text-center py-2 text-slate-600">W</th>
                  <th class="text-center py-2 text-slate-600">D</th>
                  <th class="text-center py-2 text-slate-600">L</th>
                  <th class="text-center py-2 text-slate-600">PTS</th>
                </tr>
              </thead>
              <tbody>
                <tr 
                  *ngFor="let team of getTeamsByGroup(group); let i = index"
                  class="border-b border-slate-100 hover:bg-slate-50"
                  [class.bg-sky-50]="i < 2"
                >
                  <td class="py-2 font-bold">{{ i + 1 }}</td>
                  <td class="py-2">
                    <div class="flex items-center gap-2">
                      <span class="text-xl">{{ team.flag || '🏳️' }}</span>
                      <span class="font-medium text-slate-800">{{ team.name }}</span>
                    </div>
                  </td>
                  <td class="text-center py-2">{{ team.matchesPlayed || 0 }}</td>
                  <td class="text-center py-2 text-green-600 font-bold">{{ team.wins || 0 }}</td>
                  <td class="text-center py-2 text-slate-600">{{ team.draws || 0 }}</td>
                  <td class="text-center py-2 text-red-600">{{ team.losses || 0 }}</td>
                  <td class="text-center py-2 font-bold text-sky-600">{{ team.points || 0 }}</td>
                </tr>
              </tbody>
            </table>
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
export class StandingsComponent implements OnInit {
  allTeams: Team[] = [];
  loading = true;
  error: string | null = null;
  groups = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadStandings();
  }

  loadStandings(): void {
    this.loading = true;
    this.error = null;
    
    this.apiService.getTeams().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.allTeams = response.data;
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load standings. Please try again later.';
        this.loading = false;
        console.error('Error loading standings:', err);
      }
    });
  }

  getTeamsByGroup(group: string): Team[] {
    return this.allTeams
      .filter(team => team.group === group)
      .sort((a, b) => {
        if ((b.points || 0) !== (a.points || 0)) {
          return (b.points || 0) - (a.points || 0);
        }
        if ((b.goalDifference || 0) !== (a.goalDifference || 0)) {
          return (b.goalDifference || 0) - (a.goalDifference || 0);
        }
        return (b.goalsFor || 0) - (a.goalsFor || 0);
      });
  }
}
