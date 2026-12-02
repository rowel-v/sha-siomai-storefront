type FoodCategories = 'MEAL_SETS' | 'SPECIALTY_SIOMAI' | 'REGULAR_SIOMAI' | 'RICES' | 'DRINKS';

interface FoodVariant {
  price: number;
  images: string[];
  servingDescription: string; // Portion details shown on the card, e.g. "1 cup Java Rice + 4 pcs Big Siomai".
  available?: boolean;
}

/**
 * A single product on the menu. Each item has at least one variant,
 * and the card lets the customer switch between them.
 */
interface FoodItem {
  name: string;
  category: FoodCategories;
  variants: [FoodVariant, ...FoodVariant[]]; // Versions of this item. Use one entry for single-price items.
  isPopular?: boolean;
}

const foods = {
  MEAL_SETS: [
    {
      name: 'Set 1',
      category: 'MEAL_SETS',
      variants: [
        {
          servingDescription: '1 cup Java Rice + 4pcs Dimsum Siomai',
          images: ['/food-menu/meal-sets/set1/set1-1.webp', '/food-menu/meal-sets/set1/set1-2.webp'],
          price: 35,
          available: true,
        },
      ],
      isPopular: true,
    },

    {
      name: 'Set 2',
      category: 'MEAL_SETS',
      variants: [
        {
          servingDescription: '1 cup Java Rice + 3pcs Big Pork Siomai',
          images: ['/food-menu/meal-sets/set2/serving1/set2-1.webp'],
          price: 45,
          available: true,
        },
        {
          servingDescription: '1 cup Java Rice + 3pcs Big Chicken Siomai',
          images: [
            '/food-menu/meal-sets/set2/serving2/set2-1.webp',
            '/food-menu/meal-sets/set2/serving2/set2-2.webp',
          ],
          price: 45,
          available: true,
        },
      ],
      isPopular: true,
    },

    {
      name: 'Set 3',
      category: 'MEAL_SETS',
      variants: [
        {
          servingDescription: '1 cup Java Rice + 3pcs Big Japanese Siomai',
          images: ['/food-menu/meal-sets/set3/set1-1.webp', '/food-menu/meal-sets/set3/set1-2.webp'],
          price: 55,
          available: true,
        },
      ],
      isPopular: true,
    },

    {
      name: 'Set 4',
      category: 'MEAL_SETS',
      variants: [
        {
          servingDescription:
            '1 cup Java Rice + 1pc Big pork + 1pc Big Chicken + 1pc Big Japanese + 2pcs Dimsum + sagot gulaman',
          images: ['/food-menu/meal-sets/set4/set1-1.webp'],
          price: 70,
          available: true,
        },
      ],
      isPopular: true,
    },
  ],

  SPECIALTY_SIOMAI: [
    {
      name: 'Big Japanese Siomai',
      category: 'SPECIALTY_SIOMAI',
      variants: [
        {
          servingDescription: '1pc Big Japanese Siomai',
          images: [
            '/food-menu/specialty-siomai/japanese-siomai/japanese_siomai_1.webp',
            '/food-menu/specialty-siomai/japanese-siomai/japanese_siomai_2.webp',
            '/food-menu/specialty-siomai/japanese-siomai/japanese_siomai_3.webp',
          ],
          price: 12,
          available: true,
        },
      ],
      isPopular: true,
    },

    {
      name: 'Big Chicken Siomai',
      category: 'SPECIALTY_SIOMAI',
      variants: [
        {
          servingDescription: '1pc Big Chicken Siomai',
          images: [
            '/food-menu/specialty-siomai/big-chicken-siomai/big_chicken_siomai_1.webp',
            '/food-menu/specialty-siomai/big-chicken-siomai/big_chicken_siomai_2.webp',
            '/food-menu/specialty-siomai/big-chicken-siomai/big_chicken_siomai_3.webp',
          ],
          price: 10,
          available: true,
        },
      ],
      isPopular: true,
    },
  ],

  REGULAR_SIOMAI: [
    {
      name: 'Big Pork Siomai',
      category: 'REGULAR_SIOMAI',
      variants: [
        {
          servingDescription: '1 pc Big Pork Siomai',
          images: [
            '/food-menu/regular-siomai/big-pork-siomai/big_pork_siomai_1.webp',
            '/food-menu/regular-siomai/big-pork-siomai/big_pork_siomai_2.webp',
            '/food-menu/regular-siomai/big-pork-siomai/big_pork_siomai_3.webp',
          ],
          price: 10,
          available: true,
        },
      ],
      isPopular: true,
    },

    {
      name: 'Dimsum Siomai',
      category: 'REGULAR_SIOMAI',
      variants: [
        {
          servingDescription: '1 pc Regular Siomai',
          images: [
            '/food-menu/regular-siomai/dimsum-siomai/dimsum_siomai_1.webp',
            '/food-menu/regular-siomai/dimsum-siomai/dimsum_siomai_2.webp',
            '/food-menu/regular-siomai/dimsum-siomai/dimsum_siomai_3.webp',
          ],
          price: 5,
          available: true,
        },
      ],
      isPopular: true,
    },
  ],

  RICES: [
    {
      name: 'Java Rice',
      category: 'RICES',
      variants: [
        {
          servingDescription: '1 cup Java Rice',
          images: ['/food-menu/rices/java-rice.webp'],
          price: 15,
          available: true,
        },
      ],
      isPopular: true,
    },
  ],

  DRINKS: [
    {
      name: 'Palamig',
      category: 'DRINKS',
      variants: [
        {
          servingDescription: 'Small',
          images: ['/food-menu/drinks/small.webp'],
          price: 5,
          available: true,
        },
        {
          servingDescription: 'Large',
          images: ['/food-menu/drinks/large.webp'],
          price: 10,
          available: true,
        },
      ],
      isPopular: true,
    },
  ],
} satisfies Record<FoodCategories, FoodItem[]>;

export type { FoodItem, FoodVariant };
export { foods };
