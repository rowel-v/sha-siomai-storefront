import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmSheetImports } from '@spartan-ng/helm/sheet';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideTextAlignJustify, lucideX } from '@ng-icons/lucide';

@Component({
  selector: 'app-nav-drawer',
  imports: [HlmSheetImports, HlmFieldImports, HlmButtonImports, HlmInputImports, NgIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './nav-drawer.html',
  styles: ``,
  providers: provideIcons({ lucideTextAlignJustify, lucideX }),
})
export class NavDrawer {}
