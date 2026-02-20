import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { AnimateOnScrollDirective } from '../../directives/animate-on-scroll.directive';
import { GlossaryTerm } from '../../models';

@Component({
  selector: 'app-glossary',
  standalone: true,
  imports: [CommonModule, AnimateOnScrollDirective],
  template: `
    <div class="glossary-container">
      <header class="page-header">
        <h1>Physics Glossary</h1>
        <p>Simple and clear explanations of essential physics concepts and terms</p>
      </header>

      <div class="search-filter">
        <input type="text" 
               placeholder="Search glossary terms..." 
               (keyup)="searchTerms($event)"
               class="search-input">
        <div class="filters">
          <button *ngFor="let cat of categories" 
                  (click)="filterByCategory(cat)"
                  [class.active]="selectedCategory === cat"
                  class="filter-btn">
            {{ cat }}
          </button>
        </div>
      </div>

      <div class="glossary-grid">
        <div *ngFor="let term of filteredTerms" 
             class="glossary-card" 
             appAnimateOnScroll>
          <div class="card-header">
            <h3>{{ term.term }}</h3>
            <span class="category-badge">{{ term.category }}</span>
          </div>

          <p class="definition">{{ term.definition }}</p>

          <div *ngIf="term.relatedTerms && term.relatedTerms.length > 0" class="related-terms">
            <h4>Related Terms</h4>
            <div class="related-list">
              <span *ngFor="let relatedTerm of term.relatedTerms" class="related-tag">
                {{ relatedTerm }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div *ngIf="filteredTerms.length === 0" class="no-results">
        <p>No glossary terms found. Try adjusting your search or filters.</p>
      </div>
    </div>
  `,
  styles: [`
    .glossary-container {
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

    .search-filter {
      margin-bottom: 2.5rem;
    }

    .search-input {
      width: 100%;
      max-width: 500px;
      display: block;
      margin: 0 auto 1.5rem;
      padding: 0.75rem 1rem;
      border: 2px solid #ddd;
      border-radius: 8px;
      font-size: 1rem;
      transition: all 0.3s ease;
    }

    .search-input:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    .filters {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
      justify-content: center;
    }

    .filter-btn {
      padding: 0.5rem 1.5rem;
      border: 2px solid #ddd;
      border-radius: 20px;
      background: white;
      cursor: pointer;
      transition: all 0.3s ease;
      font-weight: 500;
    }

    .filter-btn:hover {
      border-color: #667eea;
      color: #667eea;
    }

    .filter-btn.active {
      background: #667eea;
      color: white;
      border-color: #667eea;
    }

    .glossary-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 2rem;
    }

    .glossary-card {
      background: white;
      border-radius: 12px;
      padding: 2rem;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      transition: all 0.3s ease;
      border-left: 4px solid #764ba2;
    }

    .glossary-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: start;
      margin-bottom: 1rem;
    }

    .card-header h3 {
      margin: 0;
      font-size: 1.3rem;
      color: #333;
      flex: 1;
    }

    .category-badge {
      background: #764ba2;
      color: white;
      padding: 0.25rem 0.75rem;
      border-radius: 12px;
      font-size: 0.8rem;
      font-weight: 600;
      white-space: nowrap;
    }

    .definition {
      color: #666;
      line-height: 1.8;
      margin: 1rem 0 0 0;
      font-size: 1rem;
    }

    .related-terms {
      margin-top: 1.5rem;
      padding-top: 1.5rem;
      border-top: 1px solid #eee;
    }

    .related-terms h4 {
      margin: 0 0 0.75rem 0;
      font-size: 0.95rem;
      text-transform: uppercase;
      color: #764ba2;
      font-weight: 700;
    }

    .related-list {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    .related-tag {
      display: inline-block;
      background: #f0e5ff;
      color: #764ba2;
      padding: 0.4rem 0.8rem;
      border-radius: 12px;
      font-size: 0.85rem;
      font-weight: 500;
    }

    .no-results {
      text-align: center;
      padding: 3rem;
      color: #999;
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
      .glossary-container {
        margin-left: 70px;
        padding: 1.5rem;
      }

      .page-header h1 {
        font-size: 1.8rem;
      }

      .glossary-grid {
        grid-template-columns: 1fr;
      }

      .search-input {
        max-width: 100%;
      }
    }
  `]
})
export class GlossaryComponent implements OnInit {
  glossaryTerms: GlossaryTerm[] = [];
  filteredTerms: GlossaryTerm[] = [];
  categories: string[] = [];
  selectedCategory = 'All';
  searchTerm = '';

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.glossaryTerms = this.dataService.getAllGlossaryTerms();
    this.filteredTerms = this.glossaryTerms;
    this.categories = ['All', ...new Set(this.glossaryTerms.map(t => t.category))];
  }

  filterByCategory(category: string) {
    this.selectedCategory = category;
    this.applyFilters();
  }

  searchTerms(event: Event) {
    const target = event.target as HTMLInputElement;
    this.searchTerm = target.value.toLowerCase();
    this.applyFilters();
  }

  private applyFilters() {
    this.filteredTerms = this.glossaryTerms.filter(term => {
      const categoryMatch = this.selectedCategory === 'All' || term.category === this.selectedCategory;
      const searchMatch = this.searchTerm === '' || 
                         term.term.toLowerCase().includes(this.searchTerm) ||
                         term.definition.toLowerCase().includes(this.searchTerm);
      return categoryMatch && searchMatch;
    });
  }
}
