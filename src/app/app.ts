import { Component, signal } from '@angular/core';
import { Header } from './features/header/header';
import { Footer } from './features/footer/footer';
import { LandingIntro } from './features/content/landing-intro/landing-intro';
import { FoodMenu } from './features/content/food-menu/food-menu';
import { Contact } from './features/content/contact/contact';
import { Location } from './features/content/location/location';
import { ScrollReveal } from './directives/animations/scroll-reveal';

@Component({
  selector: 'app-root',
  imports: [Header, Footer, LandingIntro, FoodMenu, Contact, Location, ScrollReveal],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('sha-siomai-storefront');
}
