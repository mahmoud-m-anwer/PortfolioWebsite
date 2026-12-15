import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PROFILE_INFO } from '../data/portfolio.data';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {
  profile = PROFILE_INFO;
  coursework = [
    'C++ & OOP',
    'Data Structures & Algorithms',
    'Databases & SQL',
    'Operating Systems',
    'Linux',
    'Computer Networks (CCNA)',
    'Embedded Systems',
    'Microprocessors',
    'Computer Graphics',
    'Python & Java & PHP'
  ];
}
