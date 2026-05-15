import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="bg-gradient-to-r from-sky-600 to-blue-800 shadow-lg">
      <div class="container mx-auto px-4">
        <div class="flex items-center justify-between h-16">
          <div class="flex items-center space-x-2">
            <span class="text-white text-2xl font-bold">⚽</span>
            <a routerLink="/home" class="text-white text-xl font-bold hover:text-sky-200 transition-colors">
              World Cup 2026
            </a>
          </div>
          
          <nav class="hidden md:flex space-x-6">
            <a 
              routerLink="/home" 
              routerLinkActive="text-sky-200"
              class="text-white hover:text-sky-200 transition-colors font-medium"
            >
              Home
            </a>
            <a 
              routerLink="/teams" 
              routerLinkActive="text-sky-200"
              class="text-white hover:text-sky-200 transition-colors font-medium"
            >
              Teams
            </a>
            <a 
              routerLink="/matches" 
              routerLinkActive="text-sky-200"
              class="text-white hover:text-sky-200 transition-colors font-medium"
            >
              Matches
            </a>
            <a 
              routerLink="/standings" 
              routerLinkActive="text-sky-200"
              class="text-white hover:text-sky-200 transition-colors font-medium"
            >
              Standings
            </a>
            <a 
              routerLink="/stadiums" 
              routerLinkActive="text-sky-200"
              class="text-white hover:text-sky-200 transition-colors font-medium"
            >
              Stadiums
            </a>
          </nav>

          <button 
            (click)="toggleMobileMenu()"
            class="md:hidden text-white hover:text-sky-200 focus:outline-none"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>

        <!-- Mobile menu -->
        <div *ngIf="isMobileMenuOpen" class="md:hidden pb-4">
          <nav class="flex flex-col space-y-2">
            <a routerLink="/home" class="text-white hover:text-sky-200 transition-colors py-2">Home</a>
            <a routerLink="/teams" class="text-white hover:text-sky-200 transition-colors py-2">Teams</a>
            <a routerLink="/matches" class="text-white hover:text-sky-200 transition-colors py-2">Matches</a>
            <a routerLink="/standings" class="text-white hover:text-sky-200 transition-colors py-2">Standings</a>
            <a routerLink="/stadiums" class="text-white hover:text-sky-200 transition-colors py-2">Stadiums</a>
          </nav>
        </div>
      </div>
    </header>
  `,
  styles: `
    :host {
      display: block;
    }
  `
})
export class HeaderComponent {
  isMobileMenuOpen = false;

  constructor(private router: Router) {}

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }
}
