import { Component, input } from '@angular/core';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { FoodItem } from '../../food-data';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-food-item-card',
  imports: [HlmCardImports, NgOptimizedImage],
  templateUrl: './food-item-card.html',
  styles: ``,
})
export class FoodItemCard {
  food = input.required<FoodItem>();
}
