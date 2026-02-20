import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { AnimateOnScrollDirective } from '../../directives/animate-on-scroll.directive';
import { Formula } from '../../models';

@Component({
  selector: 'app-formulas',
  standalone: true,
  imports: [CommonModule, AnimateOnScrollDirective],
  template: `
    <div class="formulas-container">
      <header class="page-header">
        <h1>Physics Formulas</h1>
        <p>A comprehensive collection of essential physics equations and their explanations</p>
      </header>

      <div class="filters">
        <button *ngFor="let cat of categories" 
                (click)="filterByCategory(cat)"
                [class.active]="selectedCategory === cat"
                class="filter-btn">
          {{ cat }}
        </button>
      </div>

      <div class="formulas-grid">
        <div *ngFor="let formula of filteredFormulas" 
             class="formula-card" 
             appAnimateOnScroll>
          <div class="formula-header">
            <h3>{{ formula.name }}</h3>
            <span class="category-badge">{{ formula.category }}</span>
          </div>
          
          <div class="formula-equation">
            <code>{{ formula.formula }}</code>
          </div>

          <p class="formula-description">{{ formula.description }}</p>

          <div *ngIf="formula.variables" class="variables-section">
            <h4>Variables</h4>
            <ul class="variables-list">
              <li *ngFor="let var of formula.variables">
                <strong>{{ var.name }}</strong> — {{ var.unit }}
              </li>
            </ul>
          </div>

          <div *ngIf="formula.examples" class="examples-section">
            <h4>Example</h4>
            <p *ngFor="let example of formula.examples">{{ example }}</p>
          </div>
        </div>
      </div>

      <div *ngIf="filteredFormulas.length === 0" class="no-results">
        <p>No formulas found in this category.</p>
      </div>
    </div>
  `,
  styles: [`
    .formulas-container {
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

    .filters {
      display: flex;
      gap: 1rem;
      margin-bottom: 2rem;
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

    .formulas-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 2rem;
    }

    .formula-card {
      background: white;
      border-radius: 12px;
      padding: 2rem;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      transition: all 0.3s ease;
      border-left: 4px solid #667eea;
    }

    .formula-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
    }

    .formula-header {
      display: flex;
      justify-content: space-between;
      align-items: start;
      margin-bottom: 1rem;
    }

    .formula-header h3 {
      margin: 0;
      font-size: 1.3rem;
      color: #333;
      flex: 1;
    }

    .category-badge {
      background: #667eea;
      color: white;
      padding: 0.25rem 0.75rem;
      border-radius: 12px;
      font-size: 0.8rem;
      font-weight: 600;
      white-space: nowrap;
    }

    .formula-equation {
      background: #f5f7ff;
      padding: 1rem;
      border-radius: 8px;
      margin: 1rem 0;
      border-left: 3px solid #764ba2;
    }

    .formula-equation code {
      font-size: 1.1rem;
      color: #764ba2;
      font-weight: 600;
      font-family: 'Monaco', 'Courier New', monospace;
    }

    .formula-description {
      color: #666;
      line-height: 1.6;
      margin: 1rem 0;
    }

    .variables-section,
    .examples-section {
      margin-top: 1.5rem;
      padding-top: 1.5rem;
      border-top: 1px solid #eee;
    }

    .variables-section h4,
    .examples-section h4 {
      margin: 0 0 0.75rem 0;
      font-size: 0.95rem;
      text-transform: uppercase;
      color: #764ba2;
      font-weight: 700;
    }

    .variables-list {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .variables-list li {
      padding: 0.5rem 0;
      color: #666;
      font-size: 0.95rem;
    }

    .examples-section p {
      margin: 0.5rem 0;
      color: #666;
      font-size: 0.95rem;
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
      .formulas-container {
        margin-left: 70px;
        padding: 1.5rem;
      }

      .page-header h1 {
        font-size: 1.8rem;
      }

      .formulas-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class FormulasComponent implements OnInit {
  formulas: Formula[] = [];
  filteredFormulas: Formula[] = [];
  categories: string[] = [];
  selectedCategory = 'All';

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.formulas = this.dataService.getAllFormulas();
    this.filteredFormulas = this.formulas;
    this.categories = ['All', ...new Set(this.formulas.map(f => f.category))];
  }

  filterByCategory(category: string) {
    this.selectedCategory = category;
    if (category === 'All') {
      this.filteredFormulas = this.formulas;
    } else {
      this.filteredFormulas = this.formulas.filter(f => f.category === category);
    }
  }
}
