import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  PORTFOLIO_PROJECTS,
  PROJECT_FILTERS,
  ProjectCategory
} from '../data/portfolio.data';
import { ProjectCardComponent } from '../components/project-card/project-card';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, ProjectCardComponent],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects {
  filters = PROJECT_FILTERS;
  selectedCategory = signal<ProjectCategory>('all');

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
}
