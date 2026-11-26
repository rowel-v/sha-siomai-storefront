import { Component, input } from '@angular/core';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
import { FoodItemCard } from './food-item-card/food-item-card';
import { FoodItem } from '../food-data';
import { HlmCarouselImports } from '@spartan-ng/helm/carousel';

@Component({
  selector: 'app-food-item-details-dialog',
  imports: [HlmDialogImports, FoodItemCard, HlmCarouselImports],
  templateUrl: './food-item-details-dialog.html',
  styles: ``,
})
export class FoodItemDetailsDialog {
  food = input.required<FoodItem>();
}
