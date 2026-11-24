import { Component, signal } from '@angular/core';
import { Header } from './features/header/header';
import { Footer } from './features/footer/footer';
import { LandingIntro } from './features/content/landing-intro/landing-intro';

@Component({
  selector: 'app-root',
  imports: [Header, Footer, LandingIntro],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('sha-siomai-storefront');
}
