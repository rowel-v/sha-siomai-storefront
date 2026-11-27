import { Component } from '@angular/core';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmTabsImports } from '@spartan-ng/helm/tabs';
import { FoodItem, foodItemsData } from './food-data';
import { FoodItemCard } from './food-item-details-dialog/food-item-card/food-item-card';
import { HlmDialogImports } from '@spartan-ng/helm/dialog';
import { FoodItemDetailsDialog } from './food-item-details-dialog/food-item-details-dialog';

@Component({
  selector: 'app-food-menu',
  imports: [HlmTabsImports, HlmButtonImports, HlmCardImports, FoodItemCard, HlmDialogImports, FoodItemDetailsDialog],
  templateUrl: './food-menu.html',
  styles: ``,
})
export class FoodMenu {
  private readonly foodItems: FoodItem[] = foodItemsData;

  protected readonly meal_sets = foodItemsData.filter((f) => f.category === 'MEAL_SETS');
  protected readonly specialty_siomais = foodItemsData.filter((f) => f.category === 'SPECIALTY_SIOMAI');
  protected readonly regular_siomais = foodItemsData.filter((f) => f.category === 'REGULAR_SIOMAI');
  protected readonly rices = foodItemsData.filter((f) => f.category === 'RICE');
  protected readonly drinks = foodItemsData.filter((f) => f.category === 'DRINKS');
}
