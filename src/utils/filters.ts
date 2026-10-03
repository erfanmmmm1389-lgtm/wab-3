import { FilterState, Product } from '../types';
import { matchesSearch } from './search';

export const initialFilterState: FilterState = {
  searchQuery: '',
  category: 'all',
  skinType: 'all',
  skinConcern: 'all',
  ingredient: 'all',
  priceRange: [0, 2000000],
  onlyInStock: false,
  onlyDiscounted: false,
  selectedVolume: 'all',
  sort: 'newest',
};

export function filterAndSortProducts(products: Product[], filters: FilterState): Product[] {
  let result = products.filter((product) => {
    // Search query
    if (filters.searchQuery) {
      const match = matchesSearch(
        filters.searchQuery,
        product.persianName,
        product.englishName,
        product.brand,
        product.categoryPersian,
        product.shortDescription,
        product.description,
        product.ingredients,
        product.tags
      );
      if (!match) return false;
    }

    // Category
    if (filters.category && filters.category !== 'all') {
      if (product.category !== filters.category) return false;
    }

    // Skin Type
    if (filters.skinType && filters.skinType !== 'all') {
      if (!product.skinTypes.includes(filters.skinType as any)) return false;
    }

    // Skin Concern
    if (filters.skinConcern && filters.skinConcern !== 'all') {
      if (!product.skinConcerns.includes(filters.skinConcern as any)) return false;
    }

    // Ingredient
    if (filters.ingredient && filters.ingredient !== 'all') {
      const hasIngredient = product.ingredients.some((ing) =>
        ing.toLowerCase().includes(filters.ingredient.toLowerCase())
      );
      if (!hasIngredient) return false;
    }

    // In Stock
    if (filters.onlyInStock && product.stock <= 0) {
      return false;
    }

    // Discounted
    if (filters.onlyDiscounted && (!product.discount || product.discount <= 0)) {
      return false;
    }

    // Volume
    if (filters.selectedVolume && filters.selectedVolume !== 'all') {
      const hasVolume = product.availableVolumes.some((v) => v.size === filters.selectedVolume);
      if (!hasVolume) return false;
    }

    // Price Range
    if (
      product.price < filters.priceRange[0] ||
      product.price > filters.priceRange[1]
    ) {
      return false;
    }

    return true;
  });

  // Sorting
  switch (filters.sort) {
    case 'newest':
      result = [...result].sort((a, b) => (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0));
      break;
    case 'bestseller':
      result = [...result].sort((a, b) => (b.bestSeller ? 1 : 0) - (a.bestSeller ? 1 : 0));
      break;
    case 'popular':
      result = [...result].sort((a, b) => b.rating * b.reviewCount - a.rating * a.reviewCount);
      break;
    case 'price-asc':
      result = [...result].sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      result = [...result].sort((a, b) => b.price - a.price);
      break;
    case 'discount':
      result = [...result].sort((a, b) => (b.discount || 0) - (a.discount || 0));
      break;
    default:
      break;
  }

  return result;
}
