import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { AnimateOnScrollDirective } from '../../directives/animate-on-scroll.directive';
import { Quote } from '../../models';

@Component({
  selector: 'app-quotes',
  standalone: true,
  imports: [CommonModule, AnimateOnScrollDirective],
  template: `
    <div class="quotes-container">
      <header class="page-header">
        <h1>Inspirational Quotes</h1>
        <p>Words of wisdom from great scientists and thinkers</p>
      </header>

      <div class="quotes-grid">
        <div *ngFor="let quote of allQuotes; let idx = index" 
             class="quote-card" 
             [style.animation-delay]="(idx * 0.1) + 's'"
             appAnimateOnScroll>
          <div class="quote-mark-start">"</div>
          <p class="quote-text">{{ quote.text }}</p>
          <div class="quote-mark-end">"</div>
          <p class="quote-author">— {{ quote.author }}</p>
          <span class="category-tag">{{ quote.category }}</span>
        </div>
      </div>

      <section class="featured-quote-section">
        <h2>Quote of the Moment</h2>
        <div class="featured-quote" appAnimateOnScroll>
          <div class="quote-mark-start">"</div>
          <p class="featured-text">{{ dailyQuote.text }}</p>
          <div class="quote-mark-end">"</div>
          <p class="featured-author">— {{ dailyQuote.author }}</p>
        </div>
        <button class="refresh-btn" (click)="refreshQuote()">Get New Quote</button>
      </section>
    </div>
  `,
  styles: [`
    .quotes-container {
      margin-left: 250px;
      padding: 2rem;
      min-height: 100vh;
    }

    .page-header {
      text-align: center;
      margin-bottom: 3rem;
    }

    .page-header h1 {
      font-size: 2.5rem;
      color: #667eea;
      margin: 0 0 0.5rem 0;
    }

    .page-header p {
      font-size: 1.1rem;
      color: #666;
      margin: 0;
    }

    .quotes-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 2rem;
      margin-bottom: 4rem;
    }

    .quote-card {
      background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
      color: white;
      border-radius: 12px;
      padding: 2.5rem 2rem;
      box-shadow: 0 4px 12px rgba(245, 87, 108, 0.25);
      transition: all 0.3s ease;
      position: relative;
    }

    .quote-card:nth-child(2n) {
      background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
      box-shadow: 0 4px 12px rgba(79, 172, 254, 0.25);
    }

    .quote-card:nth-child(3n) {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.25);
    }

    .quote-card:nth-child(4n) {
      background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
      box-shadow: 0 4px 12px rgba(250, 112, 154, 0.25);
    }

    .quote-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.2);
    }

    .quote-mark-start,
    .quote-mark-end {
      font-size: 3rem;
      line-height: 1;
      opacity: 0.3;
    }

    .quote-mark-start {
      display: block;
      margin: -0.5rem 0 0.5rem 0;
    }

    .quote-mark-end {
      display: block;
      text-align: right;
      margin: 0 0 1rem 0;
    }

    .quote-text {
      font-size: 1.1rem;
      font-style: italic;
      line-height: 1.8;
      margin: 1rem 0;
    }

    .quote-author {
      font-weight: 600;
      margin: 1rem 0 0 0;
      opacity: 0.95;
    }

    .category-tag {
      display: inline-block;
      background: rgba(255, 255, 255, 0.2);
      padding: 0.25rem 0.75rem;
      border-radius: 12px;
      font-size: 0.8rem;
      font-weight: 600;
      margin-top: 1rem;
    }

    .featured-quote-section {
      text-align: center;
      margin-top: 4rem;
    }

    .featured-quote-section h2 {
      font-size: 2rem;
      color: #667eea;
      margin-bottom: 2rem;
    }

    .featured-quote {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border-radius: 12px;
      padding: 3rem 2rem;
      max-width: 700px;
      margin: 0 auto 2rem;
      box-shadow: 0 8px 32px rgba(102, 126, 234, 0.3);
    }

    .featured-quote .quote-text {
      font-size: 1.4rem;
      margin: 2rem 0;
    }

    .featured-quote .quote-author {
      font-size: 1.1rem;
    }

    .shared-text {
      font-size: 1.4rem;
      margin: 2rem 0;
    }

    .featured-author {
      font-weight: 600;
      font-size: 1.1rem;
    }

    .refresh-btn {
      padding: 0.75rem 2rem;
      background: #667eea;
      color: white;
      border: 2px solid #667eea;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      font-size: 1rem;
    }

    .refresh-btn:hover {
      background: white;
      color: #667eea;
      transform: translateY(-2px);
    }

    .refresh-btn:active {
      transform: translateY(0);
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
      .quotes-container {
        margin-left: 70px;
        padding: 1.5rem;
      }

      .page-header h1 {
        font-size: 1.8rem;
      }

      .quotes-grid {
        grid-template-columns: 1fr;
      }

      .featured-quote {
        padding: 2rem;
      }

      .shared-text {
        font-size: 1.2rem;
      }
    }
  `]
})
export class QuotesComponent implements OnInit {
  allQuotes: Quote[] = [];
  dailyQuote!: Quote;

  constructor(private dataService: DataService) {}

  ngOnInit() {
    // Get all quotes
    this.allQuotes = this.dataService.getAllQuotes();
    this.refreshQuote();
  }

  refreshQuote() {
    this.dailyQuote = this.dataService.getRandomQuote();
  }
}

