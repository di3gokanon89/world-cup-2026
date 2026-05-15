import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../shared/services/api.service';
import { Stadium } from '../../shared/models/team.model';

@Component({
  selector: 'app-stadiums',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-4xl font-bold mb-8 text-slate-800">World Cup 2026 Stadiums</h1>
      
      <div *ngIf="loading" class="text-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-600 mx-auto"></div>
        <p class="mt-4 text-slate-600">Loading stadiums...</p>
      </div>

      <div *ngIf="error" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
        {{ error }}
      </div>

      <div *ngIf="!loading && stadiums.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          *ngFor="let stadium of stadiums" 
          class="bg-white rounded-xl shadow-md hover:shadow-lg transition-all overflow-hidden"
        >
          <div class="bg-gradient-to-br from-slate-700 to-slate-900 p-6">
            <div class="text-5xl mb-3">🏟️</div>
            <h2 class="text-2xl font-bold text-white mb-1">{{ stadium.name }}</h2>
            <p class="text-slate-300">{{ stadium.city }}, {{ stadium.country }}</p>
          </div>
          <div class="p-4">
            <div class="flex justify-between items-center mb-3">
              <span class="text-slate-600">Capacity</span>
              <span class="font-bold text-slate-800">{{ stadium.capacity?.toLocaleString() || 'N/A' }}</span>
            </div>
            <div class="flex justify-between items-center mb-3">
              <span class="text-slate-600">Matches</span>
              <span class="font-bold text-slate-800">{{ stadium.matchesScheduled || 0 }}</span>
            </div>
            <div *ngIf="stadium.latitude && stadium.longitude" class="text-sm text-slate-500">
              <p>📍 {{ stadium.latitude.toFixed(4) }}, {{ stadium.longitude.toFixed(4) }}</p>
            </div>
          </div>
        </div>
      </div>

      <div *ngIf="!loading && stadiums.length === 0" class="text-center py-12">
        <p class="text-slate-600">No stadiums found. Stadium information will be available soon.</p>
      </div>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
  `
})
export class StadiumsComponent implements OnInit {
  stadiums: Stadium[] = [];
  loading = true;
  error: string | null = null;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadStadiums();
  }

  loadStadiums(): void {
    this.loading = true;
    this.error = null;
    
    this.apiService.getStadiums().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.stadiums = response.data;
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load stadiums. Please try again later.';
        this.loading = false;
        console.error('Error loading stadiums:', err);
      }
    });
  }
}
