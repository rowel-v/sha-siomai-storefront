import { Component, computed, input, linkedSignal, Signal, WritableSignal } from '@angular/core';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
import { FoodItemCard } from './food-item-card/food-item-card';
import { FoodItem, FoodVariant, isSizedVariant, Pricing, SizeSelection, startingPriceOf } from '../food-data';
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
  providers: [provideIcons({ lucideX })],
})
export class FoodItemDetailsDialog {
  food = input.required<FoodItem>();

  // inside the class, next to the other fields
protected readonly priceOf = startingPriceOf;
protected readonly isSizedRow = isSizedVariant;

  protected availableVariants: Signal<FoodVariant[]> = computed(() => this.food().variants);

  // Resets to the item's default variant when the food input changes.
  protected selectedVariant: WritableSignal<FoodVariant> = linkedSignal(
    () => this.food().defaultVariant,
  );

  protected isSized: Signal<boolean> = computed(() => isSizedVariant(this.selectedVariant()));

  // Sizes of the selected variant, or an empty list for single-price variants.
  protected availableSizes: Signal<SizeSelection[]> = computed(() => {
    const variant = this.selectedVariant();
    return isSizedVariant(variant) ? variant.sizes.map((s) => s.size) : [];
  });

  // Defaults to the first size whenever the selected variant changes.
  protected selectedSize: WritableSignal<SizeSelection | null> = linkedSignal(
    () => this.availableSizes().at(0) ?? null,
  );

  // Price and images for what the user is looking at right now.
  protected selectedPricing: Signal<Pricing> = computed(() => {
    const variant = this.selectedVariant();

    if (!isSizedVariant(variant)) return variant;

    return variant.sizes.find((s) => s.size === this.selectedSize()) ?? variant.sizes[0];
  });

  protected onChangeSelectedVariant(index: number): void {
    const variant = this.availableVariants().at(index);
    if (variant) this.selectedVariant.set(variant);
  }

  protected onChangeSelectedSize(index: number): void {
    const size = this.availableSizes().at(index);
    if (size) this.selectedSize.set(size);
  }
}
