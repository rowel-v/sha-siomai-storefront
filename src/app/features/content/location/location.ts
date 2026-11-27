import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideArrowUpRight, lucideClock, lucideMapPin } from '@ng-icons/lucide';
import { HlmBadgeImports } from '@spartan-ng/helm/badge';

@Component({
  selector: 'app-location',
  imports: [NgIcon, HlmBadgeImports],
  templateUrl: './location.html',
  styles: ``,
  providers: [provideIcons({ lucideMapPin, lucideClock, lucideArrowUpRight })],
})
export class Location {}
