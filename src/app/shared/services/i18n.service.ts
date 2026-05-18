import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import enTranslations from '../i18n/en.json';
import esTranslations from '../i18n/es.json';

export type Language = 'en' | 'es';

@Injectable({
  providedIn: 'root'
})
export class I18nService {
  private currentLanguage: Language = 'en';
  private readonly translations: { [key in Language]: any } = {
    en: enTranslations,
    es: esTranslations
  };
  private readonly languageSubject = new BehaviorSubject<Language>('en');

  constructor() {
    // Load saved language from localStorage
    const savedLang = localStorage.getItem('language') as Language;
    if (savedLang && (savedLang === 'en' || savedLang === 'es')) {
      this.currentLanguage = savedLang;
      this.languageSubject.next(savedLang);
    }
  }

  setLanguage(language: Language): void {
    this.currentLanguage = language;
    localStorage.setItem('language', language);
    this.languageSubject.next(language);
  }

  getLanguage(): Language {
    return this.currentLanguage;
  }

  getLanguage$(): Observable<Language> {
    return this.languageSubject.asObservable();
  }

  translate(key: string): string {
    const keys = key.split('.');
    let value: any = this.translations[this.currentLanguage];

    for (const k of keys) {
      if (value?.[k] === undefined) {
        return key; // Return key if translation not found
      }
      value = value[k];
    }

    return value;
  }

  instant(key: string): string {
    return this.translate(key);
  }
}
