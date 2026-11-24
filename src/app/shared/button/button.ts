import { Component, input } from '@angular/core';
import { buttonVariants, HlmButtonImports } from '@spartan-ng/helm/button';

type ButtonOptions = NonNullable<Parameters<typeof buttonVariants>[0]>;
type ButtonVariant = NonNullable<ButtonOptions['variant']>;
type ButtonSize = NonNullable<ButtonOptions['size']>;

@Component({
  selector: 'app-button',
  imports: [HlmButtonImports],
  templateUrl: './button.html',
  styles: ``,
})
export class Button {
  variant = input<ButtonVariant>('default');
  size = input<ButtonSize>('default');
  class = input.required<string>();
}
