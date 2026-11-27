import { Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideArrowUpRight, lucidePhone } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';

@Component({
  selector: 'app-contact',
  imports: [NgIcon, HlmButtonImports],
  templateUrl: './contact.html',
  styles: ``,
  providers: [provideIcons({ lucidePhone, lucideArrowUpRight })],
})
export class Contact {}
