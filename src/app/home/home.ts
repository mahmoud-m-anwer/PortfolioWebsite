import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {
  CERTIFICATIONS,
  PORTFOLIO_PROJECTS,
  PROFILE_INFO,
  PROJECT_FILTERS,
  ProjectCategory,
  SKILL_GROUPS
} from '../data/portfolio.data';
import { ProjectCardComponent } from '../components/project-card/project-card';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, ProjectCardComponent],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  profile = PROFILE_INFO;
  filters = PROJECT_FILTERS;
  skillGroups = SKILL_GROUPS;
  certifications = CERTIFICATIONS;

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
