import { Component, inject } from '@angular/core';
import { ShaInfoService } from '../../../services/sha-info-service';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-landing-intro',
  imports: [NgOptimizedImage],
  templateUrl: './landing-intro.html',
  styles: ``,
})
export class LandingIntro {
  shaInfo = inject(ShaInfoService);
}
