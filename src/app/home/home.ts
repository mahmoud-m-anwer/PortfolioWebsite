import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {
  CERTIFICATIONS,
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  PROFILE_INFO,
  PROJECT_FILTERS,
  ProjectCategory,
  SKILL_GROUPS
} from '../data/portfolio.data';
import { ProjectCardComponent } from '../components/project-card/project-card';
import { LightboxModalComponent } from '../components/lightbox-modal/lightbox-modal';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, ProjectCardComponent, LightboxModalComponent],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  profile = PROFILE_INFO;
  filters = PROJECT_FILTERS;
  skillGroups = SKILL_GROUPS;
  certifications = CERTIFICATIONS;

  selectedCategory = signal<ProjectCategory>('all');
  activePreviewProject = signal<PortfolioProject | null>(null);
  activePreviewIndex = signal<number>(0);

  spotlightProjects = PORTFOLIO_PROJECTS.filter((p) => p.isRealScreenshot);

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

  openPreview(project: PortfolioProject, index = 0): void {
    this.activePreviewIndex.set(index);
    this.activePreviewProject.set(project);
  }

  closePreview(): void {
    this.activePreviewProject.set(null);
  }
}
