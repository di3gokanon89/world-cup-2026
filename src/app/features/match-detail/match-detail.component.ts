import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../../shared/services/api.service';
import { Match } from '../../shared/models/team.model';
import { CardModule } from 'primeng/card';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { MessageModule } from 'primeng/message';
import { I18nPipe } from '../../shared/pipes/i18n.pipe';
import { I18nService } from '../../shared/services/i18n.service';

@Component({
  selector: 'app-match-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, CardModule, ProgressSpinnerModule, TagModule, ButtonModule, MessageModule, I18nPipe],
  templateUrl: './match-detail.component.html',
  styleUrls: ['./match-detail.component.scss']
})
export class MatchDetailComponent implements OnInit {
  match: Match | null = null;
  loading = true;
  error: string | null = null;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly apiService: ApiService,
    private readonly i18nService: I18nService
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

  formatGroupLabel(group: string): string {
    return `${this.i18nService.translate('matchDetail.group')} ${group}`;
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
