import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioProject } from '../../data/portfolio.data';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <article class="project-card surface-card">
      <button
        type="button"
        class="media-wrap img-outline"
        (click)="preview.emit(project)"
        [attr.aria-label]="'Open visual preview for ' + project.title"
      >
        <img
          [src]="project.coverImage"
          [alt]="project.title + ' preview'"
          class="cover-img"
          loading="lazy"
          width="640"
          height="400"
        />
        <div class="media-badges">
          <span class="badge-frosted" [class.real]="project.isRealScreenshot">
            {{ project.visualTypeLabel }}
          </span>
          @if (project.gallery.length > 1) {
            <span class="badge-frosted tabular-nums">{{ project.gallery.length }} Screens</span>
          }
        </div>
        <div class="zoom-hint">
          <span>Click to Inspect</span>
        </div>
      </button>

      <div class="card-body-inner">
        <div class="card-meta-row">
          <span class="chip chip-accent">{{ project.categoryLabel }}</span>
          @if (project.statusBadge) {
            <span class="chip chip-demo">{{ project.statusBadge }}</span>
          }
        </div>

        <h3 class="project-title">
          {{ project.title }}
          @if (project.statusBadge) {
            <span class="inline-demo">Demo</span>
          }
        </h3>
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
            GitHub Code <span aria-hidden="true">&#8599;</span>
          </a>
          <button type="button" class="preview-btn" (click)="preview.emit(project)">
            Preview ({{ project.gallery.length }})
          </button>
        </div>
      </div>
    </article>
  `,
  styles: [`
    .project-card {
      padding: 8px;
      display: flex;
      flex-direction: column;
      height: 100%;
    }
    .media-wrap {
      position: relative;
      width: 100%;
      aspect-ratio: 16 / 10;
      border-radius: 10px;
      overflow: hidden;
      padding: 0;
      border: none;
      background: #060a14;
      cursor: pointer;
      display: block;
    }
    .cover-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: transform 280ms cubic-bezier(0.2, 0, 0, 1);
    }
    .project-card:hover .cover-img {
      transform: scale(1.035);
    }
    .media-badges {
      position: absolute;
      top: 0.6rem;
      left: 0.6rem;
      right: 0.6rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.4rem;
      pointer-events: none;
    }
    .badge-frosted {
      padding: 0.24rem 0.6rem;
      border-radius: 999px;
      font-family: var(--font-mono);
      font-size: 0.71rem;
      font-weight: 500;
      color: #e2e8f0;
      background: rgba(9, 14, 26, 0.78);
      backdrop-filter: blur(8px);
      border: 1px solid rgba(255, 255, 255, 0.14);
    }
    .badge-frosted.real {
      color: #6ee7b7;
      border-color: rgba(16, 185, 129, 0.4);
    }
    .zoom-hint {
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(9, 14, 26, 0.75), transparent 55%);
      display: flex;
      align-items: flex-end;
      justify-content: flex-end;
      padding: 0.65rem 0.75rem;
      opacity: 0;
      transition: opacity 180ms ease;
    }
    .zoom-hint span {
      font-size: 0.78rem;
      font-weight: 600;
      color: #f8fafc;
      background: rgba(56, 189, 248, 0.22);
      border: 1px solid rgba(56, 189, 248, 0.45);
      padding: 0.22rem 0.6rem;
      border-radius: 8px;
      backdrop-filter: blur(6px);
    }
    .media-wrap:hover .zoom-hint,
    .media-wrap:focus-visible .zoom-hint {
      opacity: 1;
    }
    .card-body-inner {
      padding: 1rem 0.8rem 0.75rem;
      display: flex;
      flex-direction: column;
      flex: 1;
    }
    .card-meta-row {
      margin-bottom: 0.6rem;
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
      align-items: center;
    }
    .chip-demo {
      background: rgba(245, 158, 11, 0.14);
      color: #fbbf24;
      border-color: rgba(245, 158, 11, 0.35);
    }
    .inline-demo {
      display: inline-block;
      vertical-align: middle;
      margin-left: 0.4rem;
      padding: 0.12rem 0.5rem;
      border-radius: 6px;
      font-family: var(--font-mono);
      font-size: 0.72rem;
      font-weight: 600;
      background: rgba(245, 158, 11, 0.16);
      color: #fbbf24;
      border: 1px solid rgba(245, 158, 11, 0.35);
    }
    .project-title {
      font-family: var(--font-display);
      font-size: 1.15rem;
      font-weight: 700;
      color: var(--text-primary);
      margin: 0 0 0.45rem;
    }
    .project-summary {
      font-size: 0.9rem;
      color: var(--text-secondary);
      margin: 0 0 0.7rem;
    }
    .project-highlights {
      margin: 0 0 0.95rem;
      padding-left: 1.1rem;
      color: var(--text-secondary);
      font-size: 0.83rem;
    }
    .project-highlights li + li {
      margin-top: 0.25rem;
    }
    .stack-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.35rem;
      margin-top: auto;
    }
    .card-footer-row {
      margin-top: 0.95rem;
      padding-top: 0.8rem;
      border-top: 1px solid var(--border-subtle);
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.5rem;
    }
    .repo-link {
      display: inline-flex;
      align-items: center;
      gap: 0.3rem;
      min-height: 40px;
      font-size: 0.87rem;
      font-weight: 600;
      color: var(--accent-primary);
    }
    .repo-link:hover {
      text-decoration: underline;
    }
    .preview-btn {
      min-height: 40px;
      padding: 0.35rem 0.75rem;
      border-radius: 8px;
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--text-primary);
      background: var(--bg-elevated);
      border: 1px solid var(--border-strong);
      cursor: pointer;
    }
    .preview-btn:hover {
      border-color: var(--accent-primary);
    }
  `]
})
export class ProjectCardComponent {
  @Input({ required: true }) project!: PortfolioProject;
  @Output() preview = new EventEmitter<PortfolioProject>();
}
