import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { NavDrawer } from './nav-drawer/nav-drawer';

@Component({
  selector: 'app-header',
  imports: [NavDrawer],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {}
