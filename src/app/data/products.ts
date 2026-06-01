export interface Product {
  id: number;
  name: string;
  category: string;
  regularPrice: number;
  salePrice: number;
  emoji: string;
  bg: string;
  badge?: 'hot' | 'limited' | 'new';
  crazyDeal?: boolean;
  giftCardValue?: number;
}

export const PRODUCTS: Product[] = [
  { id: 1,  name: "Honey Nut Cereal 18oz",          category: "Food & Beverage",  regularPrice: 4.99,  salePrice: 2.49, emoji: "🥣",  bg: "#FEF3C7", badge: "hot",     crazyDeal: true,  giftCardValue: 2.49 },
  { id: 2,  name: "Select-A-Size Paper Towels 6pk", category: "Cleaning",          regularPrice: 8.99,  salePrice: 3.99, emoji: "🧻",  bg: "#EFF6FF"                                                         },
  { id: 3,  name: "Fresh Scent Laundry Detergent",  category: "Cleaning",          regularPrice: 12.99, salePrice: 5.49, emoji: "🫧",  bg: "#EFF6FF", badge: "limited"                                       },
  { id: 4,  name: "Mixed Nuts Trail Mix 2lb",        category: "Food & Beverage",  regularPrice: 7.99,  salePrice: 3.49, emoji: "🥜",  bg: "#FEF3C7"                                                         },
  { id: 5,  name: "Dark Roast K-Cups 24ct",          category: "Food & Beverage",  regularPrice: 14.99, salePrice: 6.99, emoji: "☕",  bg: "#FEF3C7", badge: "hot",     crazyDeal: true,  giftCardValue: 6.99 },
  { id: 6,  name: "Ultra Dish Soap 3-Pack",          category: "Cleaning",          regularPrice: 6.99,  salePrice: 2.99, emoji: "🧴",  bg: "#ECFDF5"                                                         },
  { id: 7,  name: "Whey Protein Bars 12ct",          category: "Health & Beauty",   regularPrice: 18.99, salePrice: 7.99, emoji: "💪",  bg: "#FDF4FF", badge: "new",     crazyDeal: true,  giftCardValue: 7.99 },
  { id: 8,  name: "Marinara Sauce 4-Pack",           category: "Food & Beverage",  regularPrice: 9.99,  salePrice: 3.99, emoji: "🍝",  bg: "#FEF2F2"                                                         },
  { id: 9,  name: "Vanilla Soy Candle Set",          category: "Home & Garden",     regularPrice: 19.99, salePrice: 6.99, emoji: "🕯️", bg: "#FFFBEB", badge: "limited", crazyDeal: true,  giftCardValue: 6.99 },
  { id: 10, name: "Premium Multi-Vitamins 90ct",     category: "Health & Beauty",   regularPrice: 15.99, salePrice: 5.99, emoji: "💊",  bg: "#FDF4FF"                                                         },
  { id: 11, name: "Beef Jerky Variety Pack 8oz",     category: "Food & Beverage",  regularPrice: 8.99,  salePrice: 3.49, emoji: "🥩",  bg: "#FEF3C7"                                                         },
  { id: 12, name: "Moisturizing Hand Soap 3-Pack",   category: "Health & Beauty",   regularPrice: 7.99,  salePrice: 2.99, emoji: "🧼",  bg: "#FDF4FF"                                                         },
];

export const CATEGORIES = [
  { name: "Food & Beverage", emoji: "🛒", bg: "#FEF3C7", text: "#92400E" },
  { name: "Cleaning",        emoji: "🧹", bg: "#EFF6FF", text: "#1E40AF" },
  { name: "Health & Beauty", emoji: "💄", bg: "#FDF4FF", text: "#7E22CE" },
  { name: "Home & Garden",   emoji: "🏡", bg: "#ECFDF5", text: "#065F46" },
  { name: "Seasonal",        emoji: "🎉", bg: "#FFF7ED", text: "#C2410C" },
  { name: "Apparel",         emoji: "👕", bg: "#F0FDF4", text: "#166534" },
];
