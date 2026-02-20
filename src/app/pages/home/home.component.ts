import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DataService } from '../../services/data.service';
import { AnimateOnScrollDirective } from '../../directives/animate-on-scroll.directive';
import { Quote, Experiment } from '../../models';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, AnimateOnScrollDirective],
  template: `
    <div class="home-container">
      <section class="hero">
        <div class="hero-content">
          <h1 class="main-title">Welcome to KnowPhysics</h1>
          <p class="subtitle">Master Physics Through Interactive Learning, Formulas, and Experiments</p>
          <div class="cta-buttons">
            <a routerLink="/formulas" class="btn btn-primary">Explore Formulas</a>
            <a routerLink="/experiments" class="btn btn-secondary">View Experiments</a>
          </div>
        </div>
      </section>

      <section class="featured-section">
        <div class="featured-grid">
          <div class="featured-card quote-card" appAnimateOnScroll>
            <div class="card-header">
              <h3>Quote of the Day</h3>
              <svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 21c3 0 7-1 7-8V5c0-1.25-4.6-5-7-5-1.25 0-2.5.756-2.5 2.972v9C.5 20 2.75 21 3 21z"/>
              </svg>
            </div>
            <div class="card-body">
              <p class="quote-text">"{{ quoteOfDay.text }}"</p>
              <p class="quote-author">— {{ quoteOfDay.author }}</p>
            </div>
          </div>

          <div class="featured-card experiment-card" appAnimateOnScroll>
            <div class="card-header">
              <h3>Experiment of the Day</h3>
              <svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13 2h-2v3h2V2zM6.22 4.81L4.81 6.22 7.05 8.46l1.41-1.41L6.22 4.81zm11.56 0l-2.24 2.24 1.41 1.41 2.24-2.24-1.41-1.41zM12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zm0 2c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3z"/>
              </svg>
            </div>
            <div class="card-body">
              <h4>{{ experimentOfDay.title }}</h4>
              <p class="difficulty" [ngClass]="'difficulty-' + experimentOfDay.difficulty.toLowerCase()">
                {{ experimentOfDay.difficulty }}
              </p>
              <p>{{ experimentOfDay.description }}</p>
              <a routerLink="/experiments" class="view-link">View All Experiments →</a>
            </div>
          </div>
        </div>
      </section>

      <section class="stats-section">
        <h2>Your Learning Hub</h2>
        <div class="stats-grid">
          <div class="stat-card" appAnimateOnScroll>
            <div class="stat-number">{{ stats.formulas }}</div>
            <div class="stat-label">Formulas</div>
            <p>Physics equations and explanations</p>
          </div>
          <div class="stat-card" appAnimateOnScroll>
            <div class="stat-number">{{ stats.experiments }}</div>
            <div class="stat-label">Experiments</div>
            <p>Hands-on practical demonstrations</p>
          </div>
          <div class="stat-card" appAnimateOnScroll>
            <div class="stat-number">{{ stats.glossaryTerms }}</div>
            <div class="stat-label">Glossary Terms</div>
            <p>Physics concepts explained simply</p>
          </div>
          <div class="stat-card" appAnimateOnScroll>
            <div class="stat-number">{{ stats.courses }}</div>
            <div class="stat-label">Courses</div>
            <p>Structured learning paths for all levels</p>
          </div>
        </div>
      </section>

      <section class="features-section">
        <h2>Why Choose KnowPhysics?</h2>
        <div class="features-grid">
          <div class="feature-card icon-card1" appAnimateOnScroll>
            <div class="feature-icon">📚</div>
            <h3>Comprehensive Library</h3>
            <p>Access a vast collection of formulas, experiments, and educational content all in one place.</p>
          </div>
          <div class="feature-card icon-card2" appAnimateOnScroll>
            <div class="feature-icon">🔬</div>
            <h3>Hands-On Experiments</h3>
            <p>Learn by doing with practical experiments that bring physics concepts to life.</p>
          </div>
          <div class="feature-card icon-card3" appAnimateOnScroll>
            <div class="feature-icon">💡</div>
            <h3>Simple Explanations</h3>
            <p>Complex physics made easy with clear, understandable explanations for every concept.</p>
          </div>
          <div class="feature-card icon-card4" appAnimateOnScroll>
            <div class="feature-icon">⚡</div>
            <h3>Free & Always Learning</h3>
            <p>Free access to all learning materials. No subscriptions, no membership required.</p>
          </div>
        </div>
      </section>

      <section class="cta-section">
        <h2>Ready to Master Physics?</h2>
        <p>Start exploring our formulas, experiments, and glossary today</p>
        <div class="cta-buttons">
          <a routerLink="/formulas" class="btn btn-primary btn-lg">Explore Formulas</a>
          <a routerLink="/glossary" class="btn btn-secondary btn-lg">Learn Concepts</a>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .home-container {
      margin-left: 250px;
      padding: 2rem;
      min-height: 100vh;
    }

    .hero {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 4rem 2rem;
      border-radius: 12px;
      text-align: center;
      margin-bottom: 3rem;
      box-shadow: 0 8px 32px rgba(102, 126, 234, 0.2);
    }

    .hero-content {
      max-width: 800px;
      margin: 0 auto;
    }

    .main-title {
      font-size: 3rem;
      font-weight: 700;
      margin: 0 0 1rem 0;
      animation: slideDown 0.6s ease-out;
    }

    .subtitle {
      font-size: 1.3rem;
      margin: 0 0 2rem 0;
      opacity: 0.95;
      animation: slideUp 0.6s ease-out 0.2s both;
    }

    .cta-buttons {
      display: flex;
      gap: 1rem;
      justify-content: center;
      flex-wrap: wrap;
      animation: slideUp 0.6s ease-out 0.4s both;
    }

    .btn {
      padding: 0.75rem 1.5rem;
      border-radius: 8px;
      text-decoration: none;
      font-weight: 600;
      transition: all 0.3s ease;
      border: none;
      cursor: pointer;
      font-size: 1rem;
    }

    .btn-primary {
      background-color: white;
      color: #667eea;
    }

    .btn-primary:hover {
      transform: translateY(-3px);
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
    }

    .btn-secondary {
      background-color: rgba(255, 255, 255, 0.15);
      color: white;
      border: 2px solid white;
    }

    .btn-secondary:hover {
      background-color: rgba(255, 255, 255, 0.25);
      transform: translateY(-3px);
    }

    .btn-lg {
      padding: 1rem 2rem;
      font-size: 1.1rem;
    }

    .featured-section {
      margin-bottom: 3rem;
    }

    .featured-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 2rem;
    }

    .featured-card {
      background: white;
      border-radius: 12px;
      padding: 2rem;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      transition: all 0.3s ease;
    }

    .featured-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
    }

    .quote-card {
      background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
      color: white;
    }

    .experiment-card {
      background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
      color: white;
    }

    .card-header {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 1.5rem;
      font-size: 0.9rem;
      opacity: 0.9;
    }

    .card-header h3 {
      margin: 0;
      font-size: 1rem;
    }

    .icon {
      width: 24px;
      height: 24px;
    }

    .quote-text {
      font-size: 1.3rem;
      font-style: italic;
      margin: 1rem 0;
      line-height: 1.6;
    }

    .quote-author {
      margin: 1.5rem 0 0 0;
      font-size: 0.95rem;
      opacity: 0.9;
    }

    .card-body h4 {
      margin: 0 0 0.5rem 0;
      font-size: 1.3rem;
    }

    .difficulty {
      display: inline-block;
      padding: 0.25rem 0.75rem;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 600;
      margin: 0.5rem 0 1rem 0;
      background-color: rgba(255, 255, 255, 0.3);
    }

    .difficulty-easy {
      background-color: rgba(100, 255, 100, 0.3);
    }

    .difficulty-medium {
      background-color: rgba(255, 255, 100, 0.3);
    }

    .difficulty-hard {
      background-color: rgba(255, 100, 100, 0.3);
    }

    .view-link {
      color: white;
      text-decoration: none;
      font-weight: 600;
      margin-top: 1rem;
      display: inline-block;
      transition: all 0.3s ease;
    }

    .view-link:hover {
      transform: translateX(5px);
    }

    .stats-section {
      margin: 4rem 0;
    }

    .stats-section h2 {
      text-align: center;
      font-size: 2rem;
      margin-bottom: 2.5rem;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 2rem;
    }

    .stat-card {
      background: white;
      padding: 2rem;
      border-radius: 12px;
      text-align: center;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
      transition: all 0.3s ease;
      border-left: 4px solid #667eea;
    }

    .stat-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
    }

    .stat-number {
      font-size: 3rem;
      font-weight: 700;
      color: #667eea;
      margin: 0.5rem 0;
    }

    .stat-label {
      font-size: 1.1rem;
      font-weight: 600;
      color: #333;
      margin: 0.5rem 0;
    }

    .stat-card p {
      color: #666;
      font-size: 0.95rem;
      margin: 1rem 0 0 0;
    }

    .features-section {
      margin: 4rem 0;
    }

    .features-section h2 {
      text-align: center;
      font-size: 2rem;
      margin-bottom: 2.5rem;
    }

    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
    }

    .feature-card {
      background: white;
      padding: 2rem;
      border-radius: 12px;
      text-align: center;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
      transition: all 0.3s ease;
    }

    .feature-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.15);
    }

    .feature-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .feature-card h3 {
      font-size: 1.2rem;
      margin: 1rem 0;
      color: #667eea;
    }

    .feature-card p {
      color: #666;
      line-height: 1.6;
      margin: 0;
    }

    .icon-card1 {
      border-top: 4px solid #667eea;
    }

    .icon-card2 {
      border-top: 4px solid #f5576c;
    }

    .icon-card3 {
      border-top: 4px solid #4facfe;
    }

    .icon-card4 {
      border-top: 4px solid #764ba2;
    }

    .cta-section {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 4rem 2rem;
      border-radius: 12px;
      text-align: center;
      margin-top: 4rem;
    }

    .cta-section h2 {
      font-size: 2.2rem;
      margin: 0 0 0.5rem 0;
    }

    .cta-section > p {
      font-size: 1.1rem;
      margin: 0 0 2rem 0;
      opacity: 0.95;
    }

    @keyframes slideDown {
      from {
        opacity: 0;
        transform: translateY(-30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    :global(.fadeInUp) {
      animation: fadeInUp 0.6s ease-out forwards;
    }

    @media (max-width: 768px) {
      .home-container {
        margin-left: 70px;
        padding: 1.5rem;
      }

      .hero {
        padding: 2rem 1rem;
      }

      .main-title {
        font-size: 2rem;
      }

      .subtitle {
        font-size: 1rem;
      }

      .cta-buttons {
        flex-direction: column;
      }

      .featured-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class HomeComponent implements OnInit {
  quoteOfDay!: Quote;
  experimentOfDay!: Experiment;
  stats = { formulas: 0, experiments: 0, glossaryTerms: 0, courses: 0 };

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.quoteOfDay = this.dataService.getRandomQuote();
    this.experimentOfDay = this.dataService.getRandomExperiment();
    this.stats = this.dataService.getStats();
  }
}
