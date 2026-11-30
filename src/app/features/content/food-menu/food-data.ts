type FoodCategories = 'MEAL_SETS' | 'SPECIALTY_SIOMAI' | 'REGULAR_SIOMAI' | 'RICES' | 'DRINKS';
export type SizeSelection = 'SMALL' | 'MEDIUM' | 'LARGE';

export interface Pricing {
  price: number;
  images: string[];
}

interface FoodSize extends Pricing {
  size: SizeSelection;
}

interface BaseVariant {
  servingDescription: string;
  available: boolean;
}

interface SinglePriceVariant extends BaseVariant, Pricing {}

interface SizedVariant extends BaseVariant {
  sizes: FoodSize[];
}

export type FoodVariant = SinglePriceVariant | SizedVariant;

function pricesOf(v: FoodVariant): number[] {
  return isSizedVariant(v) ? v.sizes.map((s) => s.price) : [v.price];
}
export function startingPriceOf(v: FoodVariant): number {
  return Math.min(...pricesOf(v));
}

export interface FoodItemInit {
  id: number;
  name: string;
  category: FoodCategories;
  variants: [FoodVariant, ...FoodVariant[]];
  isPopular?: boolean;
}

export class FoodItem {
  readonly id: number;
  readonly name: string;
  readonly category: FoodCategories;
  readonly variants: [FoodVariant, ...FoodVariant[]];
  readonly isPopular: boolean;

  constructor(init: FoodItemInit) {
    this.id = init.id;
    this.name = init.name;
    this.category = init.category;
    this.variants = init.variants;
    this.isPopular = init.isPopular ?? false;
  }

  get defaultVariant(): FoodVariant {
    return this.variants[0];
  }

  /** Price and images shown on the card: the default variant's first size, or the variant itself. */
  get defaultPricing(): Pricing {
    const v = this.defaultVariant;
    return isSizedVariant(v) ? v.sizes[0] : v;
  }
}

export function isSizedVariant(v: FoodVariant): v is SizedVariant {
  return 'sizes' in v;
}

export function isSinglePriceVariant(v: FoodVariant): v is SinglePriceVariant {
  return !isSizedVariant(v);
}

export const foods = {
  MEAL_SETS: [
    new FoodItem({
      id: 1,
      name: 'Set 1',
      category: 'MEAL_SETS',
      variants: [
        {
          servingDescription: '1 cup Java Rice + 4pcs Dimsum Siomai',
          images: ['/food-menu/meal-sets/set1/set1-1.jpg'],
          price: 35,
          available: true,
        },
      ],
      isPopular: true,
    }),

    new FoodItem({
      id: 2,
      name: 'Set 2',
      category: 'MEAL_SETS',
      variants: [
        {
          servingDescription: '1 cup Java Rice + 3pcs Big Pork Siomai',
          images: ['/food-menu/meal-sets/set2/serving1/set2-1.jpg'],
          price: 45,
          available: true,
        },
        {
          servingDescription: '1 cup Java Rice + 3pcs Big Chicken Siomai',
          images: ['/food-menu/meal-sets/set2/serving2/set-2-1.jpg'],
          price: 45,
          available: true,
        },
      ],
      isPopular: true,
    }),

    new FoodItem({
      id: 3,
      name: 'Set 3',
      category: 'MEAL_SETS',
      variants: [
        {
          servingDescription: '1 cup Java Rice + 3pcs Big Japanese Siomai',
          images: ['/food-menu/meal-sets/set3/set1-1.jpg'],
          price: 55,
          available: true,
        },
      ],
      isPopular: true,
    }),

    new FoodItem({
      id: 4,
      name: 'Set 4',
      category: 'MEAL_SETS',
      variants: [
        {
          servingDescription:
            '1 cup Java Rice + 1pc Big pork + 1pc Big Chicken + 1pc Big Japanese + 2pcs Dimsum + sagot gulaman',
          images: ['/food-menu/meal-sets/set4/set1-1.jpg'],
          price: 70,
          available: true,
        },
      ],
      isPopular: true,
    }),
  ],

  SPECIALTY_SIOMAI: [
    new FoodItem({
      id: 5,
      name: 'Big Japanese Siomai',
      category: 'SPECIALTY_SIOMAI',
      variants: [
        {
          servingDescription: '1pc Big Japanese Siomai',
          images: [
            '/food-menu/specialty-siomai/japanese-siomai/japanese_siomai_1.jpg',
            '/food-menu/specialty-siomai/japanese-siomai/japanese_siomai_2.jpg',
            '/food-menu/specialty-siomai/japanese-siomai/japanese_siomai_3.jpg',
          ],
          price: 12,
          available: true,
        },
      ],
      isPopular: true,
    }),

    new FoodItem({
      id: 6,
      name: 'Big Chicken Siomai',
      category: 'SPECIALTY_SIOMAI',
      variants: [
        {
          servingDescription: '1pc Big Chicken Siomai',
          images: [
            '/food-menu/specialty-siomai/big-chicken-siomai/big_chicken_siomai_1.jpg',
            '/food-menu/specialty-siomai/big-chicken-siomai/big_chicken_siomai_2.jpg',
            '/food-menu/specialty-siomai/big-chicken-siomai/big_chicken_siomai_3.jpg',
          ],
          price: 10,
          available: true,
        },
      ],
      isPopular: true,
    }),
  ],

  REGULAR_SIOMAI: [
    new FoodItem({
      id: 7,
      name: 'Big Pork Siomai',
      category: 'REGULAR_SIOMAI',
      variants: [
        {
          servingDescription: '1 pc Big Pork Siomai',
          images: [
            '/food-menu/regular-siomai/big-pork-siomai/big_pork_siomai_1.jpg',
            '/food-menu/regular-siomai/big-pork-siomai/big_pork_siomai_2.jpg',
            '/food-menu/regular-siomai/big-pork-siomai/big_pork_siomai_3.jpg',
          ],
          price: 10,
          available: true,
        },
      ],
      isPopular: true,
    }),

    new FoodItem({
      id: 8,
      name: 'Dimsum Siomai',
      category: 'REGULAR_SIOMAI',
      variants: [
        {
          servingDescription: '1 pc Regular Siomai',
          images: [
            '/food-menu/regular-siomai/dimsum-siomai/dimsum_siomai_1.jpg',
            '/food-menu/regular-siomai/dimsum-siomai/dimsum_siomai_2.jpg',
            '/food-menu/regular-siomai/dimsum-siomai/dimsum_siomai_3.jpg',
          ],
          price: 5,
          available: true,
        },
      ],
      isPopular: true,
    }),
  ],

  RICES: [
    new FoodItem({
      id: 9,
      name: 'Java Rice',
      category: 'RICES',
      variants: [
        {
          servingDescription: '1 cup Java Rice',
          images: [],
          price: 15,
          available: true,
        },
      ],
      isPopular: true,
    }),
  ],

  DRINKS: [
    new FoodItem({
      id: 10,
      name: 'Palamig',
      category: 'DRINKS',
      variants: [
        {
          sizes: [
            {
              size: 'SMALL',
              images: [],
              price: 5,
            },
          ],
          servingDescription: 'Small Palamig',
          available: true,
        },

        {
          sizes: [
            {
              size: 'LARGE',
              images: [],
              price: 10,
            },
          ],
          servingDescription: 'Large Palamig',
          available: true,
        },
      ],
      isPopular: true,
    }),
  ],
} satisfies Record<FoodCategories, FoodItem[]>;
