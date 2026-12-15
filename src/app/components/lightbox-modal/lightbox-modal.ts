import { Component, EventEmitter, HostListener, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioProject } from '../../data/portfolio.data';

@Component({
  selector: 'app-lightbox-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (project) {
      <div class="backdrop" (click)="close.emit()" role="dialog" aria-modal="true" [attr.aria-label]="project.title + ' preview'">
        <div class="modal-card surface-card" (click)="$event.stopPropagation()">
          <div class="modal-top">
            <div>
              <div class="modal-badges">
                <span class="chip" [class.chip-emerald]="currentShot.isRealCapture" [class.chip-accent]="!currentShot.isRealCapture">
                  {{ currentShot.isRealCapture ? 'Real Capture / Photo' : project.visualTypeLabel }}
                </span>
                <span class="chip tabular-nums">{{ activeIndex + 1 }} / {{ project.gallery.length }}</span>
              </div>
              <h3 class="modal-title">{{ project.title }}</h3>
            </div>

            <div class="modal-actions">
              <a class="btn-ghost btn-sm" [href]="project.repoUrl" target="_blank" rel="noopener noreferrer">
                GitHub Repo &#8599;
              </a>
              <button type="button" class="close-btn" aria-label="Close preview" (click)="close.emit()">
                &#10005;
              </button>
            </div>
          </div>

          <div class="stage img-outline">
            <img [src]="currentShot.src" [alt]="currentShot.caption" class="stage-img" />
            @if (project.gallery.length > 1) {
              <button type="button" class="nav-arrow prev" aria-label="Previous image" (click)="prev()">&#8592;</button>
              <button type="button" class="nav-arrow next" aria-label="Next image" (click)="next()">&#8594;</button>
            }
          </div>

          <p class="caption">{{ currentShot.caption }}</p>

          @if (project.gallery.length > 1) {
            <div class="thumb-strip">
              @for (shot of project.gallery; track shot.src; let idx = $index) {
                <button
                  type="button"
                  class="thumb-btn img-outline"
                  [class.active]="idx === activeIndex"
                  (click)="activeIndex = idx"
                  [attr.aria-label]="'View image ' + (idx + 1)"
                >
                  <img [src]="shot.src" [alt]="shot.caption" />
                </button>
              }
            </div>
          }
        </div>
      </div>
    }
  `,
  styles: [`
    .backdrop {
      position: fixed;
      inset: 0;
      z-index: 999;
      background: rgba(4, 8, 18, 0.86);
      backdrop-filter: blur(10px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1rem;
    }
    .modal-card {
      width: min(980px, 100%);
      max-height: 92vh;
      overflow-y: auto;
      padding: 1.25rem;
      border-radius: 20px;
      border-color: var(--border-strong);
    }
    .modal-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 1rem;
      margin-bottom: 0.9rem;
      flex-wrap: wrap;
    }
    .modal-badges {
      display: flex;
      gap: 0.45rem;
      margin-bottom: 0.35rem;
    }
    .modal-title {
      font-family: var(--font-display);
      font-size: 1.25rem;
      margin: 0;
    }
    .modal-actions {
      display: flex;
      align-items: center;
      gap: 0.55rem;
    }
    .btn-sm {
      min-height: 40px;
      padding: 0.45rem 0.9rem;
      font-size: 0.84rem;
    }
    .close-btn {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      border: 1px solid var(--border-strong);
      background: var(--bg-elevated);
      color: var(--text-primary);
      font-size: 1rem;
      cursor: pointer;
    }
    .stage {
      position: relative;
      border-radius: 12px;
      overflow: hidden;
      background: #050811;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .stage-img {
      width: 100%;
      max-height: 62vh;
      object-fit: contain;
      display: block;
    }
    .nav-arrow {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      width: 44px;
      height: 44px;
      border-radius: 999px;
      border: 1px solid var(--border-strong);
      background: rgba(15, 23, 42, 0.85);
      color: var(--text-primary);
      font-size: 1.1rem;
      cursor: pointer;
    }
    .nav-arrow.prev { left: 0.75rem; }
    .nav-arrow.next { right: 0.75rem; }
    .caption {
      margin: 0.75rem 0 0;
      font-size: 0.9rem;
      color: var(--text-secondary);
      text-align: center;
    }
    .thumb-strip {
      display: flex;
      justify-content: center;
      gap: 0.55rem;
      margin-top: 0.85rem;
      flex-wrap: wrap;
    }
    .thumb-btn {
      width: 76px;
      height: 48px;
      padding: 0;
      border-radius: 8px;
      overflow: hidden;
      border: 2px solid transparent;
      background: #050811;
      cursor: pointer;
      opacity: 0.6;
      transition: opacity 150ms ease, border-color 150ms ease;
    }
    .thumb-btn.active,
    .thumb-btn:hover {
      opacity: 1;
      border-color: var(--accent-primary);
    }
    .thumb-btn img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
  `]
})
export class LightboxModalComponent {
  @Input() project: PortfolioProject | null = null;
  @Input() activeIndex = 0;
  @Output() close = new EventEmitter<void>();

  get currentShot() {
    if (!this.project) {
      return { src: '', caption: '', isRealCapture: false };
    }
    return this.project.gallery[this.activeIndex] ?? this.project.gallery[0];
  }

  prev(): void {
    if (!this.project) return;
    this.activeIndex = (this.activeIndex - 1 + this.project.gallery.length) % this.project.gallery.length;
  }

  next(): void {
    if (!this.project) return;
    this.activeIndex = (this.activeIndex + 1) % this.project.gallery.length;
  }

  @HostListener('document:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (!this.project) return;
    if (event.key === 'Escape') this.close.emit();
    if (event.key === 'ArrowLeft') this.prev();
    if (event.key === 'ArrowRight') this.next();
  }
}
