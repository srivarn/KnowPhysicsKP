import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <aside class="sidebar" [class.sticky]="isSticky">
      <div class="sidebar-container">
        <div class="logo">
          <h2>KnowPhysics</h2>
        </div>
        <nav class="nav-menu">
          <a routerLink="/home" routerLinkActive="active" class="nav-item">
            <svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
            </svg>
            Home
          </a>
          <a routerLink="/formulas" routerLinkActive="active" class="nav-item">
            <svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M7 2h10a1 1 0 011 1v3h3a1 1 0 011 1v14a1 1 0 01-1 1H4a1 1 0 01-1-1V7a1 1 0 011-1h3V3a1 1 0 011-1zm0 4v12h10V6H7zm3 2h4v2h-4V8zm0 4h4v2h-4v-2z"/>
            </svg>
            Formulas
          </a>
          <a routerLink="/experiments" routerLinkActive="active" class="nav-item">
            <svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M13 2h-2v3h2V2zM6.22 4.81L4.81 6.22 7.05 8.46l1.41-1.41L6.22 4.81zm11.56 0l-2.24 2.24 1.41 1.41 2.24-2.24-1.41-1.41zM12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zm0 2c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zM4 12H1v2h3v-2zm18 0v2h3v-2h-3zM7.05 16.54L4.81 18.78l1.41 1.41 2.24-2.24-1.41-1.41zm11.56 0v2.24h2.24v-1.41l-2.24-2.24-1.41 1.41z"/>
            </svg>
            Experiments
          </a>
          <a routerLink="/glossary" routerLinkActive="active" class="nav-item">
            <svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M15 18H3V6h12v1h2V5c0-1.1-.9-2-2-2H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2v-1h-2v1zM7 9h8v2H7V9zm8 6H7v-2h8v2zm3-7h2v3h3v2h-3v3h-2v-3h-3v-2h3V8z"/>
            </svg>
            Glossary
          </a>
          <a routerLink="/quotes" routerLinkActive="active" class="nav-item">
            <svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 21c3 0 7-1 7-8V5c0-1.25-4.6-5-7-5-1.25 0-2.5.756-2.5 2.972v9C.5 20 2.75 21 3 21z"/>
            </svg>
            Quotes
          </a>
        </nav>
      </div>
    </aside>
  `,
  styles: [`
    .sidebar {
      position: fixed;
      left: 0;
      top: 0;
      height: 100vh;
      width: 250px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      overflow-y: auto;
      z-index: 999;
      transition: all 0.3s ease;
    }

    .sidebar.sticky {
      position: sticky;
      top: 0;
    }

    .sidebar-container {
      padding: 2rem 0;
    }

    .logo {
      padding: 1.5rem;
      text-align: center;
      border-bottom: 2px solid rgba(255, 255, 255, 0.2);
      margin-bottom: 2rem;
    }

    .logo h2 {
      margin: 0;
      font-size: 1.5rem;
      font-weight: 700;
      letter-spacing: 1px;
    }

    .nav-menu {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      padding: 0 1rem;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 0.75rem 1rem;
      border-radius: 8px;
      color: rgba(255, 255, 255, 0.8);
      text-decoration: none;
      font-weight: 500;
      transition: all 0.3s ease;
      cursor: pointer;
    }

    .nav-item:hover {
      background-color: rgba(255, 255, 255, 0.15);
      color: white;
      transform: translateX(5px);
    }

    .nav-item.active {
      background-color: rgba(255, 255, 255, 0.25);
      color: white;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }

    .icon {
      width: 24px;
      height: 24px;
    }

    @media (max-width: 768px) {
      .sidebar {
        width: 220px;
      }
    }

    @media (max-width: 600px) {
      .sidebar {
        width: 70px;
      }
      
      .sidebar-container {
        padding: 1rem 0;
      }
      
      .logo {
        padding: 1rem;
        margin-bottom: 1rem;
      }
      
      .logo h2 {
        font-size: 0.8rem;
      }
      
      .nav-item {
        justify-content: center;
        padding: 0.75rem;
      }
    }
  `]
})
export class SidebarComponent {
  isSticky = true;

  constructor(private router: Router) {}

  navigateTo(route: string) {
    this.router.navigate([route]);
  }
}
