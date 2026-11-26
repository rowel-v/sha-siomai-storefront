import { Component, input } from '@angular/core';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { FoodItem } from '../../food-data';

@Component({
  selector: 'app-food-item-card',
  imports: [HlmCardImports],
  templateUrl: './food-item-card.html',
  styles: ``,
})
export class FoodItemCard {
  food = input.required<FoodItem>();
}
