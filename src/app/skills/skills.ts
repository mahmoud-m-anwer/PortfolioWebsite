import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CERTIFICATIONS, SKILL_GROUPS } from '../data/portfolio.data';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.css'
})
export class Skills {
  skillGroups = SKILL_GROUPS;
  certifications = CERTIFICATIONS;
}
