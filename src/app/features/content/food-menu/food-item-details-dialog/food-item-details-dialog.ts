import { Component, input, linkedSignal, WritableSignal } from '@angular/core';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
import { FoodItemCard } from './food-item-card/food-item-card';
import { FoodItem, FoodVariant } from '../food-data';
import { HlmCarouselImports } from '@spartan-ng/helm/carousel';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { NgOptimizedImage } from '@angular/common';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideX } from '@ng-icons/lucide';

@Component({
  selector: 'app-food-item-details-dialog',
  imports: [
    HlmDialogImports,
    FoodItemCard,
    HlmCarouselImports,
    HlmButtonImports,
    NgIcon,
    NgOptimizedImage,
  ],
  templateUrl: './food-item-details-dialog.html',
  styles: ``,
  providers: [provideIcons({ lucideX })],
})
export class FoodItemDetailsDialog {
  food = input.required<FoodItem>();

  // Find the variant that matches the currently selected size.
  protected selectedFoodVariant: WritableSignal<{ foodVariant: FoodVariant; index: number }> =
    linkedSignal(() => ({ foodVariant: this.food().variants.at(0)!, index: 0 }));

  onChangeSelectedFoodVariant(index: number) {
    if (this.selectedFoodVariant().index === index) return;

    this.selectedFoodVariant.set({ foodVariant: this.food().variants.at(index)!, index: index });
  }

  debug(val: string) {
    console.log(val);
  }
}
