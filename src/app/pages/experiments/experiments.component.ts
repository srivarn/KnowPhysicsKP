import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { AnimateOnScrollDirective } from '../../directives/animate-on-scroll.directive';
import { Experiment } from '../../models';

@Component({
  selector: 'app-experiments',
  standalone: true,
  imports: [CommonModule, AnimateOnScrollDirective],
  template: `
    <div class="experiments-container">
      <header class="page-header">
        <h1>Physics Experiments</h1>
        <p>Hands-on experiments to understand physics concepts through practical demonstrations</p>
      </header>

      <div class="filters">
        <div class="filter-group">
          <label>Filter by Category:</label>
          <select (change)="filterByCategory($event)">
            <option value="All">All Categories</option>
            <option *ngFor="let category of categories" [value]="category">
              {{ category }}
            </option>
          </select>
        </div>
        <div class="filter-group">
          <label>Filter by Difficulty:</label>
          <select (change)="filterByDifficulty($event)">
            <option value="All">All Levels</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>
      </div>

      <div class="experiments-grid">
        <div *ngFor="let experiment of filteredExperiments" 
             class="experiment-card" 
             appAnimateOnScroll>
          <div class="card-header">
            <h3>{{ experiment.title }}</h3>
            <span class="difficulty-badge" [ngClass]="'difficulty-' + experiment.difficulty.toLowerCase()">
              {{ experiment.difficulty }}
            </span>
          </div>

          <div class="experiment-meta">
            <span class="category">{{ experiment.category }}</span>
          </div>

          <p class="experiment-description">{{ experiment.description }}</p>

          <div *ngIf="experiment.materials" class="materials-section">
            <h4>Materials Needed</h4>
            <ul class="materials-list">
              <li *ngFor="let material of experiment.materials">{{ material }}</li>
            </ul>
          </div>

          <div *ngIf="experiment.steps" class="steps-section">
            <h4>Steps</h4>
            <ol class="steps-list">
              <li *ngFor="let step of experiment.steps">{{ step }}</li>
            </ol>
          </div>
        </div>
      </div>

      <div *ngIf="filteredExperiments.length === 0" class="no-results">
        <p>No experiments found matching your filters.</p>
      </div>
    </div>
  `,
  styles: [`
    .experiments-container {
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
      gap: 2rem;
      margin-bottom: 2rem;
      flex-wrap: wrap;
      justify-content: center;
    }

    .filter-group {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .filter-group label {
      font-weight: 600;
      color: #666;
    }

    .filter-group select {
      padding: 0.5rem 1rem;
      border: 2px solid #ddd;
      border-radius: 6px;
      font-size: 1rem;
      transition: all 0.3s ease;
    }

    .filter-group select:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    .experiments-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 2rem;
    }

    .experiment-card {
      background: white;
      border-radius: 12px;
      padding: 2rem;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      transition: all 0.3s ease;
      border-top: 4px solid #667eea;
    }

    .experiment-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: start;
      gap: 1rem;
      margin-bottom: 1rem;
    }

    .card-header h3 {
      margin: 0;
      font-size: 1.3rem;
      color: #333;
      flex: 1;
    }

    .difficulty-badge {
      padding: 0.4rem 0.8rem;
      border-radius: 12px;
      font-size: 0.8rem;
      font-weight: 600;
      white-space: nowrap;
    }

    .difficulty-easy {
      background: #eaf5e9;
      color: #2d5016;
    }

    .difficulty-medium {
      background: #fff5e6;
      color: #664d03;
    }

    .difficulty-hard {
      background: #ffe6e6;
      color: #664d03;
    }

    .experiment-meta {
      margin-bottom: 1rem;
    }

    .category {
      display: inline-block;
      background: #f0f4ff;
      color: #667eea;
      padding: 0.25rem 0.75rem;
      border-radius: 12px;
      font-size: 0.85rem;
      font-weight: 600;
    }

    .experiment-description {
      color: #666;
      line-height: 1.6;
      margin: 1rem 0;
    }

    .materials-section,
    .steps-section {
      margin-top: 1.5rem;
      padding-top: 1.5rem;
      border-top: 1px solid #eee;
    }

    .materials-section h4,
    .steps-section h4 {
      margin: 0 0 0.75rem 0;
      font-size: 0.95rem;
      text-transform: uppercase;
      color: #764ba2;
      font-weight: 700;
    }

    .materials-list,
    .steps-list {
      margin: 0;
      padding-left: 1.5rem;
      color: #666;
    }

    .materials-list li,
    .steps-list li {
      margin: 0.5rem 0;
      line-height: 1.5;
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
      .experiments-container {
        margin-left: 70px;
        padding: 1.5rem;
      }

      .page-header h1 {
        font-size: 1.8rem;
      }

      .experiments-grid {
        grid-template-columns: 1fr;
      }

      .filters {
        flex-direction: column;
        gap: 1rem;
      }

      .filter-group {
        flex-direction: column;
        align-items: flex-start;
      }
    }
  `]
})
export class ExperimentsComponent implements OnInit {
  experiments: Experiment[] = [];
  filteredExperiments: Experiment[] = [];
  categories: string[] = [];
  selectedCategory = 'All';
  selectedDifficulty = 'All';

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.experiments = this.dataService.getAllExperiments();
    this.filteredExperiments = this.experiments;
    this.categories = [...new Set(this.experiments.map(e => e.category))];
  }

  filterByCategory(event: Event) {
    const target = event.target as HTMLSelectElement;
    this.selectedCategory = target.value;
    this.applyFilters();
  }

  filterByDifficulty(event: Event) {
    const target = event.target as HTMLSelectElement;
    this.selectedDifficulty = target.value;
    this.applyFilters();
  }

  private applyFilters() {
    this.filteredExperiments = this.experiments.filter(exp => {
      const categoryMatch = this.selectedCategory === 'All' || exp.category === this.selectedCategory;
      const difficultyMatch = this.selectedDifficulty === 'All' || exp.difficulty === this.selectedDifficulty;
      return categoryMatch && difficultyMatch;
    });
  }
}
