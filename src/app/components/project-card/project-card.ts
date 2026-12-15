import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioProject } from '../../data/portfolio.data';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <article class="project-card surface-card">
      <div class="card-top">
        <span class="chip chip-accent">{{ project.categoryLabel }}</span>
        @if (project.featured) {
          <span class="chip chip-emerald">Featured</span>
        }
      </div>

      <h3 class="project-title">{{ project.title }}</h3>
      <p class="project-summary">{{ project.summary }}</p>

      <ul class="project-highlights">
        @for (point of project.highlights; track point) {
          <li>{{ point }}</li>
        }
      </ul>

      <div class="stack-row">
        @for (tech of project.stack; track tech) {
          <span class="chip">{{ tech }}</span>
        }
      </div>

      <div class="card-footer-row">
        <a
          class="repo-link"
          [href]="project.repoUrl"
          target="_blank"
          rel="noopener noreferrer"
        >
          View Repository on GitHub
          <span aria-hidden="true">&#8599;</span>
        </a>
      </div>
    </article>
  `,
  styles: [`
    .project-card {
      padding: 1.35rem;
      display: flex;
      flex-direction: column;
      height: 100%;
    }
    .card-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 0.85rem;
      flex-wrap: wrap;
    }
    .project-title {
      font-family: var(--font-display);
      font-size: 1.15rem;
      font-weight: 700;
      color: var(--text-primary);
      margin: 0 0 0.45rem;
    }
    .project-summary {
      font-size: 0.92rem;
      color: var(--text-secondary);
      margin: 0 0 0.75rem;
    }
    .project-highlights {
      margin: 0 0 1rem;
      padding-left: 1.1rem;
      color: var(--text-secondary);
      font-size: 0.85rem;
    }
    .project-highlights li + li {
      margin-top: 0.25rem;
    }
    .stack-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.35rem;
      margin-top: auto;
      padding-top: 0.5rem;
    }
    .card-footer-row {
      margin-top: 1rem;
      padding-top: 0.85rem;
      border-top: 1px solid var(--border-subtle);
    }
    .repo-link {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      font-size: 0.88rem;
      font-weight: 600;
      color: var(--accent-primary);
    }
    .repo-link:hover {
      text-decoration: underline;
    }
  `]
})
export class ProjectCardComponent {
  @Input({ required: true }) project!: PortfolioProject;
}
