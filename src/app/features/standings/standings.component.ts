import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../shared/services/api.service';
import { Team } from '../../shared/models/team.model';
import { TableModule } from 'primeng/table';
import { CardModule } from 'primeng/card';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { TagModule } from 'primeng/tag';
import { MessageModule } from 'primeng/message';
import { I18nPipe } from '../../shared/pipes/i18n.pipe';
import { I18nService } from '../../shared/services/i18n.service';

@Component({
  selector: 'app-standings',
  standalone: true,
  imports: [TableModule, CardModule, ProgressSpinnerModule, TagModule, MessageModule, I18nPipe],
  templateUrl: './standings.component.html',
  styleUrls: ['./standings.component.scss']
})
export class StandingsComponent implements OnInit {
  teams: Team[] = [];
  groupedTeams: { [key: string]: Team[] } = {};
  loading = true;
  error: string | null = null;

  constructor(
    private readonly apiService: ApiService,
    private readonly i18nService: I18nService
  ) {}

  ngOnInit(): void {
    this.loadStandings();
  }

  loadStandings(): void {
    this.loading = true;
    this.error = null;

    this.apiService.getTeams().subscribe({
      next: (response) => {
        console.log('API Response:', response);
        if (response.success && response.data) {
          const teamsWithFlags = response.data.map(team => ({
            ...team,
            flag: team.flag ? `assets/images/teams/${team.flag.toLowerCase()}.png` : ''
          }));

          const sortedTeams = [...teamsWithFlags].sort((a: Team, b: Team) => {
            if (!a.points || !b.points) return 0;
            return b.points - a.points;
          });

          this.teams = sortedTeams;
          console.log('Teams with flags:', this.teams);

          this.groupedTeams = this.teams.reduce((groups, team) => {
            const group = team.group || 'Unknown';
            if (!groups[group]) {
              groups[group] = [];
            }
            groups[group].push(team);
            return groups;
          }, {} as { [key: string]: Team[] });
          console.log('Grouped teams:', this.groupedTeams);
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

  getGroupKeys(): string[] {
    return Object.keys(this.groupedTeams).sort((a, b) => a.localeCompare(b));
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
