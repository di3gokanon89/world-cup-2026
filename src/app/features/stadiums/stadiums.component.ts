import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../shared/services/api.service';
import { Stadium } from '../../shared/models/team.model';
import { CardModule } from 'primeng/card';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { MessageModule } from 'primeng/message';
import { I18nPipe } from '../../shared/pipes/i18n.pipe';

@Component({
  selector: 'app-stadiums',
  standalone: true,
  imports: [RouterLink, CardModule, ProgressSpinnerModule, TagModule, ButtonModule, MessageModule, I18nPipe],
  templateUrl: './stadiums.component.html',
  styleUrls: ['./stadiums.component.scss']
})
export class StadiumsComponent implements OnInit {
  stadiums: Stadium[] = [];
  loading = true;
  error: string | null = null;

  constructor(private readonly apiService: ApiService) {}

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
