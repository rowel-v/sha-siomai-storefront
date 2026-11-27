import { Component } from '@angular/core';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmTabsImports } from '@spartan-ng/helm/tabs';
import { FoodItem, foodItemsData } from './food-data';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
import { FoodItemDetailsDialog } from './food-item-details-dialog/food-item-details-dialog';

@Component({
  selector: 'app-food-menu',
  imports: [
    HlmTabsImports,
    HlmButtonImports,
    HlmCardImports,
    HlmDialogImports,
    FoodItemDetailsDialog,
  ],
  templateUrl: './food-menu.html',
  styles: ``,
})
export class FoodMenu {
  private readonly foodItems: FoodItem[] = foodItemsData;

  protected readonly meal_sets = this.foodItems.filter((f) => f.category === 'MEAL_SETS');
  protected readonly specialty_siomais = this.foodItems.filter(
    (f) => f.category === 'SPECIALTY_SIOMAI',
  );
  protected readonly regular_siomais = this.foodItems.filter(
    (f) => f.category === 'REGULAR_SIOMAI',
  );
  protected readonly rices = this.foodItems.filter((f) => f.category === 'RICE');
  protected readonly drinks = this.foodItems.filter((f) => f.category === 'DRINKS');
}
