import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../shared/services/api.service';
import { Team } from '../../shared/models/team.model';
import { TableModule } from 'primeng/table';
import { CardModule } from 'primeng/card';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { MessageModule } from 'primeng/message';
import { I18nPipe } from '../../shared/pipes/i18n.pipe';
import { I18nService } from '../../shared/services/i18n.service';

@Component({
  selector: 'app-teams',
  standalone: true,
  imports: [RouterLink, TableModule, CardModule, ProgressSpinnerModule, TagModule, ButtonModule, MessageModule, I18nPipe],
  templateUrl: './teams.component.html',
  styleUrls: ['./teams.component.scss']
})
export class TeamsComponent implements OnInit {
  teams: Team[] = [];
  loading = true;
  error: string | null = null;

  constructor(
    private readonly apiService: ApiService,
    private readonly i18nService: I18nService
  ) {}

  ngOnInit(): void {
    this.loadTeams();
  }

  loadTeams(): void {
    this.loading = true;
    this.error = null;
    
    this.apiService.getTeams().subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.teams = response.data.map(team => ({
            ...team,
            flag: team.flag ? `assets/images/teams/${team.flag?.toLowerCase()}.png` : ''
          }));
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
