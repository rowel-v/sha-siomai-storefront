import { Component, signal } from '@angular/core';
import { Header } from './features/header/header';
import { Footer } from './features/footer/footer';

@Component({
  selector: 'app-root',
  imports: [Header, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('sha-siomai-storefront');
}
