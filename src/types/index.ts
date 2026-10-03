export type SkinTypeId = 'dry' | 'oily' | 'combination' | 'sensitive' | 'normal';
export type SkinConcernId = 'hydration' | 'oil-control' | 'dehydration' | 'dullness' | 'daily-care' | 'night-care';
export type CategoryId = 'cleanser' | 'toner' | 'serum' | 'moisturizer' | 'sunscreen' | 'face-mask' | 'eye-cream' | 'lip-care' | 'body-care';

export interface SkinTypeInfo {
  id: SkinTypeId;
  persianName: string;
  englishName: string;
  tagline: string;
  description: string;
  characteristics: string[];
  careTips: string[];
  recommendedProductIds: string[];
  accentColor: string;
}

export interface SkinConcernInfo {
  id: SkinConcernId;
  persianName: string;
  description: string;
}

export interface CategoryInfo {
  id: CategoryId;
  slug: string;
  persianName: string;
  englishName: string;
  description: string;
  productCount: number;
  image: string;
}

export interface IngredientInfo {
  id: string;
  persianName: string;
  englishName: string;
  shortExplanation: string;
  benefits: string[];
  roleInSkin: string;
  suitableSkinTypes: SkinTypeId[];
  productIds: string[];
}

export interface ProductVolume {
  size: string; // e.g. '30ml', '50ml', '100ml'
  persianSize: string; // e.g. '۳۰ میل'
  priceModifier: number; // multiplier or direct price
}

export interface Product {
  id: string;
  slug: string;
  persianName: string;
  englishName: string;
  brand: string;
  category: CategoryId;
  categoryPersian: string;
  price: number; // Base price in Tomans (e.g. 480000)
  oldPrice?: number; // In Tomans (e.g. 540000)
  discount?: number; // e.g. 15 for 15%
  stock: number;
  volume: string; // default e.g. '50ml'
  availableVolumes: ProductVolume[];
  skinTypes: SkinTypeId[];
  skinConcerns: SkinConcernId[];
  ingredients: string[]; // key ingredient names
  ingredientDetails?: { name: string; role: string; explanation: string }[];
  benefits: string[];
  howToUse: string[];
  description: string;
  shortDescription: string;
  images: string[];
  rating: number; // 4.8
  reviewCount: number;
  featured?: boolean;
  bestSeller?: boolean;
  newArrival?: boolean;
  tags: string[];
}

export interface RoutineStep {
  stepNumber: number;
  title: string;
  persianTitle: string;
  category: CategoryId;
  productId: string;
  tip: string;
}

export interface RoutineInfo {
  id: string;
  slug: string;
  title: string;
  englishTitle: string;
  description: string;
  skinType?: SkinTypeId;
  stepsCount: number;
  timeOfDay: 'morning' | 'night' | 'both';
  steps: RoutineStep[];
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  skinTypeTested: string;
  verifiedPurchase: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'shopping' | 'skincare' | 'shipping' | 'returns';
}

export interface CartItem {
  product: Product;
  selectedVolume: ProductVolume;
  quantity: number;
  calculatedPrice: number;
}

export type SortOption = 'newest' | 'bestseller' | 'popular' | 'price-asc' | 'price-desc' | 'discount';

export interface FilterState {
  searchQuery: string;
  category: string;
  skinType: string;
  skinConcern: string;
  ingredient: string;
  priceRange: [number, number];
  onlyInStock: boolean;
  onlyDiscounted: boolean;
  selectedVolume: string;
  sort: SortOption;
}

export type PageRoute = 
  | { name: 'home' }
  | { name: 'shop'; filterOverride?: Partial<FilterState> }
  | { name: 'product-details'; productId: string }
  | { name: 'categories'; categoryId?: CategoryId }
  | { name: 'skin-types'; skinTypeId?: SkinTypeId }
  | { name: 'routines'; routineId?: string }
  | { name: 'ingredients'; ingredientId?: string }
  | { name: 'favorites' }
  | { name: 'cart' }
  | { name: 'checkout' }
  | { name: 'about' }
  | { name: 'contact' }
  | { name: 'faq' };
