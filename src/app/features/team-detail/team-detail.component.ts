import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../../shared/services/api.service';
import { Team } from '../../shared/models/team.model';
import { CardModule } from 'primeng/card';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { MessageModule } from 'primeng/message';

@Component({
  selector: 'app-team-detail',
  standalone: true,
  imports: [RouterLink, CardModule, ProgressSpinnerModule, TagModule, ButtonModule, MessageModule],
  templateUrl: './team-detail.component.html',
  styleUrls: ['./team-detail.component.scss']
})
export class TeamDetailComponent implements OnInit {
  team: Team | null = null;
  loading = true;
  error: string | null = null;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly apiService: ApiService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadTeam(+id);
    }
  }

  loadTeam(id: number): void {
    this.loading = true;
    this.error = null;
    
    this.apiService.getTeamById(id).subscribe({
      next: (response) => {
        if (response.success && response.data) {
          this.team = response.data;
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load team details. Please try again later.';
        this.loading = false;
        console.error('Error loading team:', err);
      }
    });
  }
}
