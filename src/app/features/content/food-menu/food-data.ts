type FoodCategories = 'MEAL_SETS' | 'SPECIALTY_SIOMAI' | 'REGULAR_SIOMAI' | 'RICES' | 'DRINKS';

type FoodSize = 'SMALL' | 'MEDIUM' | 'LARGE';

interface FoodVariant {
  size?: FoodSize; // Size label. Omit for items with only one version.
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
  id: number;
  name: string;
  category: FoodCategories;
  variants: FoodVariant[]; // Versions of this item. Use one entry for single-price items.
  isPopular?: boolean;
}

const foods = {
  MEAL_SETS: [
    {
      id: 1,
      name: 'Set 1',
      category: 'MEAL_SETS',
      variants: [
        {
          servingDescription: '1 cup Java Rice + 8pcs Big Pork Siomai',
          images: [],
          price: 100,
          available: true,
        },
      ],
      isPopular: true,
    },

    {
      id: 2,
      name: 'Set 2',
      category: 'MEAL_SETS',
      variants: [
        {
          servingDescription: '10 pcs Big Pork Siomai',
          images: [],
          price: 100,
          available: true,
        },
      ],
      isPopular: true,
    },

    {
      id: 3,
      name: 'Set 3',
      category: 'MEAL_SETS',
      variants: [
        {
          servingDescription: '1 cup Java Rice + 3pcs Big Pork Siomai',
          images: [],
          price: 45,
          available: true,
        },
      ],
      isPopular: true,
    },
  ],

  SPECIALTY_SIOMAI: [
    {
      id: 4,
      name: 'Big Japanese Siomai',
      category: 'SPECIALTY_SIOMAI',
      variants: [
        {
          servingDescription: '1 pc',
          images: [
            'food-menu/japanese-siomai/japanese_siomai_1.jpg',
            'food-menu/japanese-siomai/japanese_siomai_2.jpg',
            'food-menu/japanese-siomai/japanese_siomai_3.jpg',
          ],
          price: 12,
          available: true,
        },
      ],
      isPopular: true,
    },

    {
      id: 5,
      name: 'Big Chicken Siomai',
      category: 'SPECIALTY_SIOMAI',
      variants: [
        {
          servingDescription: '1 pc',
          images: [
            'food-menu/big-chicken-siomai/big_chicken_siomai_1.jpg',
            'food-menu/big-chicken-siomai/big_chicken_siomai_2.jpg',
            'food-menu/big-chicken-siomai/big_chicken_siomai_3.jpg',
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
      id: 6,
      name: 'Big Pork Siomai',
      category: 'REGULAR_SIOMAI',
      variants: [
        {
          servingDescription: '1 pc',
          images: [
            'food-menu/big-pork-siomai/big_pork_siomai_1.jpg',
            'food-menu/big-pork-siomai/big_pork_siomai_2.jpg',
            'food-menu/big-pork-siomai/big_pork_siomai_3.jpg',
          ],
          price: 10,
          available: true,
        },
      ],
      isPopular: true,
    },

    {
      id: 7,
      name: 'Dimsum Siomai',
      category: 'REGULAR_SIOMAI',
      variants: [
        {
          servingDescription: '1 pc',
          images: [
            'food-menu/dimsum-siomai/dimsum_siomai_1.jpg',
            'food-menu/dimsum-siomai/dimsum_siomai_2.jpg',
            'food-menu/dimsum-siomai/dimsum_siomai_3.jpg',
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
      id: 8,
      name: 'Java Rice',
      category: 'RICES',
      variants: [
        {
          servingDescription: '1 cup',
          images: [],
          price: 15,
          available: true,
        },
      ],
      isPopular: true,
    },
  ],

  DRINKS: [
    {
      id: 9,
      name: 'Palamig',
      category: 'DRINKS',
      variants: [
        {
          size: 'SMALL',
          servingDescription: 'Small',
          images: [],
          price: 5,
          available: true,
        },
        {
          size: 'LARGE',
          servingDescription: 'Large',
          images: [],
          price: 10,
          available: true,
        },
      ],
      isPopular: true,
    },
  ],
} satisfies Record<FoodCategories, FoodItem[]>;

export type { FoodItem, FoodSize, FoodVariant };
export { foods };
