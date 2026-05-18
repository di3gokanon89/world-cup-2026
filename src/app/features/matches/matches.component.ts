import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../shared/services/api.service';
import { Match } from '../../shared/models/team.model';
import { CardModule } from 'primeng/card';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { TagModule } from 'primeng/tag';
import { MessageModule } from 'primeng/message';
import { I18nPipe } from '../../shared/pipes/i18n.pipe';
import { I18nService, Language } from '../../shared/services/i18n.service';

@Component({
  selector: 'app-matches',
  standalone: true,
  imports: [CommonModule, RouterLink, CardModule, ProgressSpinnerModule, TagModule, MessageModule, I18nPipe],
  templateUrl: './matches.component.html',
  styleUrls: ['./matches.component.scss']
})
export class MatchesComponent implements OnInit {
  matches: Match[] = [];
  groupedMatches: { [key: string]: Match[] } = {};
  loading = true;
  error: string | null = null;
  currentLanguage: Language = 'en';

  constructor(
    private readonly apiService: ApiService,
    private readonly i18nService: I18nService
  ) {
    this.currentLanguage = this.i18nService.getLanguage();
    this.i18nService.getLanguage$().subscribe(() => {
      this.currentLanguage = this.i18nService.getLanguage();
      this.groupMatchesByDate();
    });
  }

  ngOnInit(): void {
    this.loadMatches();
  }

  loadMatches(): void {
    this.loading = true;
    this.error = null;

    this.apiService.getMatches().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.matches = [...response.data].sort((a: Match, b: Match) => {
            return new Date(a.matchDate).getTime() - new Date(b.matchDate).getTime();
          });

          this.groupMatchesByDate();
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

  groupMatchesByDate(): void {
    const locale = this.currentLanguage === 'es' ? 'es-ES' : 'en-US';
    this.groupedMatches = this.matches.reduce((groups, match) => {
      const date = new Date(match.matchDate).toLocaleDateString(locale, {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(match);
      return groups;
    }, {} as { [key: string]: Match[] });
  }

  getDateKeys(): string[] {
    return Object.keys(this.groupedMatches);
  }

  formatMatchTime(matchDate: string): string {
    const locale = this.currentLanguage === 'es' ? 'es-ES' : 'en-US';
    return new Date(matchDate).toLocaleTimeString(locale, {
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  formatGroupLabel(group: string): string {
    return `${this.i18nService.translate('matches.group')} ${group}`;
  }

  formatStageLabel(stage: string): string {
    if (!stage) return stage;
    
    const translation = this.i18nService.translate(`matches.stage.${stage}`);
    
    if (translation && translation !== `matches.stage.${stage}`) {
      return translation;
    }
    
    return stage;
  }

  formatTeamName(teamName: string | undefined): string {
    if (!teamName) return '';
    
    const teamKey = teamName.toLowerCase().replaceAll(' ', '_');
    const translation = this.i18nService.translate(`teamNames.${teamKey}`);
    
    if (translation && translation !== `teamNames.${teamKey}`) {
      return translation;
    }
    
    return teamName;
  }
}
