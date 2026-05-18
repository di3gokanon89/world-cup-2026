import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MenubarModule } from 'primeng/menubar';
import { MenuItem } from 'primeng/api';
import { I18nService, Language } from '../../services/i18n.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, MenubarModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  items: MenuItem[] = [];
  currentLanguage: Language = 'en';

  constructor(
    private readonly router: Router,
    public readonly i18nService: I18nService
  ) {
    this.currentLanguage = this.i18nService.getLanguage();
    this.updateMenuItems();
    this.i18nService.getLanguage$().subscribe(() => {
      this.updateMenuItems();
    });
  }

  updateMenuItems(): void {
    this.items = [
      {
        label: this.i18nService.translate('header.home'),
        icon: 'pi pi-home',
        routerLink: ['/home']
      },
      {
        label: this.i18nService.translate('header.teams'),
        icon: 'pi pi-users',
        routerLink: ['/teams']
      },
      {
        label: this.i18nService.translate('header.matches'),
        icon: 'pi pi-calendar',
        routerLink: ['/matches']
      },
      {
        label: this.i18nService.translate('header.standings'),
        icon: 'pi pi-chart-bar',
        routerLink: ['/standings']
      },
      {
        label: this.i18nService.translate('header.stadiums'),
        icon: 'pi pi-building',
        routerLink: ['/stadiums']
      },
      {
        label: this.i18nService.translate('header.knockout'),
        icon: 'pi pi-trophy',
        routerLink: ['/knockout']
      }
    ];
  }

  switchLanguage(language: Language): void {
    this.i18nService.setLanguage(language);
    this.currentLanguage = language;
  }
}
