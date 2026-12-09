import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'Instituto Casa Presença';
  isLinksPage = false;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.updateLayoutMode(this.router.url);

    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.updateLayoutMode(event.urlAfterRedirects || event.url);
        if (!event.urlAfterRedirects.includes('#')) {
          window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
          document.documentElement.scrollTop = 0;
          document.body.scrollTop = 0;
        }
      });
  }

  private updateLayoutMode(url: string): void {
    const cleanUrl = (url || '').split('?')[0].split('#')[0];
    this.isLinksPage = cleanUrl === '/links' || cleanUrl === '/bio' || cleanUrl === '/instagram';
  }
}
