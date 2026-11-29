import { Component } from '@angular/core';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmTabsImports } from '@spartan-ng/helm/tabs';
import { FoodItem, foods } from './food-data';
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
  private readonly foodMenus = foods;

  protected readonly meal_sets: FoodItem[] = this.foodMenus.MEAL_SETS;
  protected readonly specialty_siomais: FoodItem[] = this.foodMenus.SPECIALTY_SIOMAI;
  protected readonly regular_siomais: FoodItem[] = this.foodMenus.REGULAR_SIOMAI;
  protected readonly rices: FoodItem[] = this.foodMenus.RICES;
  protected readonly drinks: FoodItem[] = this.foodMenus.DRINKS;
}
