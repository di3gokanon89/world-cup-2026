import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen">
      <!-- Hero Section -->
      <section class="bg-gradient-to-br from-sky-600 via-blue-700 to-indigo-800 text-white py-20">
        <div class="container mx-auto px-4">
          <div class="text-center">
            <h1 class="text-5xl md:text-6xl font-bold mb-6">World Cup 2026</h1>
            <p class="text-xl md:text-2xl mb-8 text-sky-100">
              Experience the excitement of the biggest football tournament
            </p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                routerLink="/teams" 
                class="bg-white text-blue-700 px-8 py-3 rounded-lg font-semibold hover:bg-sky-100 transition-colors"
              >
                Explore Teams
              </a>
              <a 
                routerLink="/matches" 
                class="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-700 transition-colors"
              >
                View Matches
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- Features Section -->
      <section class="py-16 bg-white">
        <div class="container mx-auto px-4">
          <h2 class="text-3xl font-bold text-center mb-12 text-slate-800">Tournament Features</h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="bg-slate-50 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div class="text-4xl mb-4">🏆</div>
              <h3 class="text-xl font-bold mb-2 text-slate-800">48 Teams</h3>
              <p class="text-slate-600">The biggest World Cup ever with 48 participating nations competing for glory.</p>
            </div>
            <div class="bg-slate-50 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div class="text-4xl mb-4">🏟️</div>
              <h3 class="text-xl font-bold mb-2 text-slate-800">16 Stadiums</h3>
              <p class="text-slate-600">Matches played across 16 world-class stadiums in the United States, Canada, and Mexico.</p>
            </div>
            <div class="bg-slate-50 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
              <div class="text-4xl mb-4">⚽</div>
              <h3 class="text-xl font-bold mb-2 text-slate-800">104 Matches</h3>
              <p class="text-slate-600">An expanded tournament format with more matches and more excitement than ever before.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Quick Links Section -->
      <section class="py-16 bg-slate-50">
        <div class="container mx-auto px-4">
          <h2 class="text-3xl font-bold text-center mb-12 text-slate-800">Quick Links</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <a 
              routerLink="/teams" 
              class="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all hover:-translate-y-1"
            >
              <div class="text-3xl mb-3">🌍</div>
              <h3 class="text-lg font-bold text-slate-800">Teams</h3>
              <p class="text-slate-600 text-sm">View all participating teams</p>
            </a>
            <a 
              routerLink="/matches" 
              class="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all hover:-translate-y-1"
            >
              <div class="text-3xl mb-3">📅</div>
              <h3 class="text-lg font-bold text-slate-800">Matches</h3>
              <p class="text-slate-600 text-sm">Check match schedule</p>
            </a>
            <a 
              routerLink="/standings" 
              class="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all hover:-translate-y-1"
            >
              <div class="text-3xl mb-3">📊</div>
              <h3 class="text-lg font-bold text-slate-800">Standings</h3>
              <p class="text-slate-600 text-sm">Group standings</p>
            </a>
            <a 
              routerLink="/stadiums" 
              class="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all hover:-translate-y-1"
            >
              <div class="text-3xl mb-3">🏟️</div>
              <h3 class="text-lg font-bold text-slate-800">Stadiums</h3>
              <p class="text-slate-600 text-sm">Venue information</p>
            </a>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
  `
})
export class HomeComponent {}
