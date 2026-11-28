import { Component, inject } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideArrowUpRight, lucideClock, lucideMapPin } from '@ng-icons/lucide';
import { HlmBadgeImports } from '@spartan-ng/helm/badge';
import { ShaInfoService } from '../../../services/sha-info-service';

@Component({
  selector: 'app-location',
  imports: [NgIcon, HlmBadgeImports],
  templateUrl: './location.html',
  styles: ``,
  providers: [provideIcons({ lucideMapPin, lucideClock, lucideArrowUpRight })],
})
export class Location {
  shaInfo = inject(ShaInfoService);
  location1 = 'PH1-G Kasiglahan';
  location2 = 'San Jose, Rodriguez, Rizal';
}
