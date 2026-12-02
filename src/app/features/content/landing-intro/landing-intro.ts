import { Component, inject } from '@angular/core';
import { ShaInfoService } from '../../../services/sha-info-service';

@Component({
  selector: 'app-landing-intro',
  imports: [],
  templateUrl: './landing-intro.html',
  styles: ``,
})
export class LandingIntro {
  shaInfo = inject(ShaInfoService);
}
