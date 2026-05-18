import { Component, OnInit } from '@angular/core';
import { CardModule } from 'primeng/card';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { MessageModule } from 'primeng/message';
import { KnockoutMatch } from '../../shared/models/team.model';
import { I18nService } from '../../shared/services/i18n.service';
import { I18nPipe } from '../../shared/pipes/i18n.pipe';

@Component({
  selector: 'app-knockout',
  standalone: true,
  imports: [CardModule, ProgressSpinnerModule, MessageModule, I18nPipe],
  templateUrl: './knockout.component.html',
  styleUrls: ['./knockout.component.scss']
})
export class KnockoutComponent implements OnInit {
  knockoutMatches: KnockoutMatch[] = [];
  loading = true;
  error: string | null = null;
  rounds: { key: string; name: string; matches: KnockoutMatch[] }[] = [];

  constructor(private readonly i18nService: I18nService) {}

  ngOnInit(): void {
    this.updateRoundNames();
    this.loadKnockoutMatches();
    
    this.i18nService.getLanguage$().subscribe(() => {
      this.updateRoundNames();
      this.organizeMatchesByRound();
    });
  }

  updateRoundNames(): void {
    this.rounds = [
      { key: 'round16', name: this.i18nService.translate('knockout.round16'), matches: [] as KnockoutMatch[] },
      { key: 'quarter', name: this.i18nService.translate('knockout.quarter'), matches: [] as KnockoutMatch[] },
      { key: 'semi', name: this.i18nService.translate('knockout.semi'), matches: [] as KnockoutMatch[] },
      { key: 'final', name: this.i18nService.translate('knockout.final'), matches: [] as KnockoutMatch[] },
      { key: 'thirdPlace', name: this.i18nService.translate('knockout.thirdPlace'), matches: [] as KnockoutMatch[] }
    ];
  }

  loadKnockoutMatches(): void {
    this.loading = true;
    this.error = null;

    // Mock data for now - replace with API call later
    this.knockoutMatches = this.getMockKnockoutData();
    this.organizeMatchesByRound();
    this.loading = false;
  }

  private getMockKnockoutData(): KnockoutMatch[] {
    return [
      // Round of 16
      { id: 1, round: 'round16', roundName: 'Round of 16', matchDate: '2026-06-15 15:00', homeTeam: 'Winner Group A', awayTeam: 'Runner-up Group B', position: 'top' },
      { id: 2, round: 'round16', roundName: 'Round of 16', matchDate: '2026-06-15 18:00', homeTeam: 'Winner Group B', awayTeam: 'Runner-up Group A', position: 'top' },
      { id: 3, round: 'round16', roundName: 'Round of 16', matchDate: '2026-06-16 15:00', homeTeam: 'Winner Group C', awayTeam: 'Runner-up Group D', position: 'top' },
      { id: 4, round: 'round16', roundName: 'Round of 16', matchDate: '2026-06-16 18:00', homeTeam: 'Winner Group D', awayTeam: 'Runner-up Group C', position: 'top' },
      { id: 5, round: 'round16', roundName: 'Round of 16', matchDate: '2026-06-17 15:00', homeTeam: 'Winner Group E', awayTeam: 'Runner-up Group F', position: 'bottom' },
      { id: 6, round: 'round16', roundName: 'Round of 16', matchDate: '2026-06-17 18:00', homeTeam: 'Winner Group F', awayTeam: 'Runner-up Group E', position: 'bottom' },
      { id: 7, round: 'round16', roundName: 'Round of 16', matchDate: '2026-06-18 15:00', homeTeam: 'Winner Group G', awayTeam: 'Runner-up Group H', position: 'bottom' },
      { id: 8, round: 'round16', roundName: 'Round of 16', matchDate: '2026-06-18 18:00', homeTeam: 'Winner Group H', awayTeam: 'Runner-up Group G', position: 'bottom' },
      // Quarter-finals
      { id: 9, round: 'quarter', roundName: 'Quarter-finals', matchDate: '2026-06-21 15:00', homeTeam: 'Winner M1', awayTeam: 'Winner M2', position: 'top', nextMatchId: 13 },
      { id: 10, round: 'quarter', roundName: 'Quarter-finals', matchDate: '2026-06-21 18:00', homeTeam: 'Winner M3', awayTeam: 'Winner M4', position: 'top', nextMatchId: 13 },
      { id: 11, round: 'quarter', roundName: 'Quarter-finals', matchDate: '2026-06-22 15:00', homeTeam: 'Winner M5', awayTeam: 'Winner M6', position: 'bottom', nextMatchId: 14 },
      { id: 12, round: 'quarter', roundName: 'Quarter-finals', matchDate: '2026-06-22 18:00', homeTeam: 'Winner M7', awayTeam: 'Winner M8', position: 'bottom', nextMatchId: 14 },
      // Semi-finals
      { id: 13, round: 'semi', roundName: 'Semi-finals', matchDate: '2026-06-25 18:00', homeTeam: 'Winner M9', awayTeam: 'Winner M10', position: 'top', nextMatchId: 15 },
      { id: 14, round: 'semi', roundName: 'Semi-finals', matchDate: '2026-06-26 18:00', homeTeam: 'Winner M11', awayTeam: 'Winner M12', position: 'bottom', nextMatchId: 15 },
      // Final
      { id: 15, round: 'final', roundName: 'Final', matchDate: '2026-06-29 18:00', homeTeam: 'Winner M13', awayTeam: 'Winner M14', position: 'top' },
      // Third Place Play-off
      { id: 16, round: 'thirdPlace', roundName: 'Third Place Play-off', matchDate: '2026-06-28 15:00', homeTeam: 'Loser M13', awayTeam: 'Loser M14', position: 'bottom' }
    ];
  }

  private organizeMatchesByRound(): void {
    this.rounds.forEach(round => {
      round.matches = this.knockoutMatches.filter(match => match.round === round.key);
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
