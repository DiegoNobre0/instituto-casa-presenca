import { Component, HostListener, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { WhatsappService } from 'src/app/services/whatsapp.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
  isScrolled: boolean = false;
  isHomePage: boolean = true;
  sidebarVisible: boolean = false;
  projectsDropdownOpen: boolean = false;
  currentUrl: string = '';

  constructor(
    private router: Router,
    private whatsappService: WhatsappService
  ) {}

  ngOnInit(): void {
    this.currentUrl = this.router.url;
    this.isHomePage = this.currentUrl === '/' || this.currentUrl === '/home';
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        this.currentUrl = event.urlAfterRedirects || event.url;
        this.isHomePage = this.currentUrl === '/' || this.currentUrl === '/home';
        this.sidebarVisible = false;
        this.projectsDropdownOpen = false;
        this.checkScroll();
      });
  }

  isProjectsActive(): boolean {
    return this.currentUrl.includes('/vivencias') ||
      this.currentUrl.includes('/servicos') ||
      this.currentUrl.includes('/metodo-origem') ||
      this.currentUrl.includes('/origem');
  }

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    this.checkScroll();
  }

  private checkScroll(): void {
    this.isScrolled = window.scrollY > 50;
  }

  whatsapp(): void {
    this.whatsappService.open();
  }

  navigate(path: string): void {
    this.router.navigate([path]);
    this.sidebarVisible = false;
  }
}
