import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  PROJECT_FILTERS,
  ProjectCategory
} from '../data/portfolio.data';
import { ProjectCardComponent } from '../components/project-card/project-card';
import { LightboxModalComponent } from '../components/lightbox-modal/lightbox-modal';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, ProjectCardComponent, LightboxModalComponent],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects {
  filters = PROJECT_FILTERS;
  selectedCategory = signal<ProjectCategory>('all');
  activePreviewProject = signal<PortfolioProject | null>(null);

  filteredProjects = computed(() => {
    const category = this.selectedCategory();
    if (category === 'all') {
      return PORTFOLIO_PROJECTS;
    }
    return PORTFOLIO_PROJECTS.filter((project) => project.category === category);
  });

  setCategory(category: ProjectCategory): void {
    this.selectedCategory.set(category);
  }

  openPreview(project: PortfolioProject): void {
    this.activePreviewProject.set(project);
  }

  closePreview(): void {
    this.activePreviewProject.set(null);
  }
}
