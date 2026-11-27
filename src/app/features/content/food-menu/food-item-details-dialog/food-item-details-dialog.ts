import { Component, computed, input, linkedSignal, Signal, WritableSignal } from '@angular/core';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
import { FoodItemCard } from './food-item-card/food-item-card';
import { FoodItem, FoodSize, FoodVariant } from '../food-data';
import { HlmCarouselImports } from '@spartan-ng/helm/carousel';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { TitleCasePipe } from '@angular/common';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideX } from '@ng-icons/lucide';

@Component({
  selector: 'app-food-item-details-dialog',
  imports: [
    HlmDialogImports,
    FoodItemCard,
    HlmCarouselImports,
    HlmButtonImports,
    TitleCasePipe,
    NgIcon,
  ],
  templateUrl: './food-item-details-dialog.html',
  styles: ``,
  providers: [provideIcons({ lucideX })],
})
export class FoodItemDetailsDialog {
  food = input.required<FoodItem>();

  // Collect the size labels defined on this food item's variants.
  protected availableSizes: Signal<FoodSize[]> = computed(() =>
    this.food()
      .variants.map((variant) => variant.size)
      .filter((size) => size !== undefined),
  );

  // Default to the first size option and update if the food's size options change.
  protected selectedSize: WritableSignal<FoodSize> = linkedSignal<FoodSize>(
    () => this.availableSizes()[0]!,
  );

  // Find the variant that matches the currently selected size.
  protected selectedFoodVariant: Signal<FoodVariant> = computed(() =>
    this.food().variants.find((variant) => variant.size === this.selectedSize())!,
  );

  onChangeSize(size: FoodSize) {
    if (this.selectedSize() !== size) {
      this.selectedSize.set(size);
    }
  }
}
