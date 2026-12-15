import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './navbar/navbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],   // 👈 خلي الـ App يعرف Navbar و Router
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {}
