import { Injectable, computed, signal } from '@angular/core';
import { PRODUCTS, ProductItem } from '../data/products.generated';

@Injectable({ providedIn: 'root' })
export class ProductService {
  readonly allProducts = signal<readonly ProductItem[]>(PRODUCTS);
  readonly selectedCategory = signal<string>('All');
  readonly searchQuery = signal<string>('');

  readonly categories = computed<readonly string[]>(() => {
    const seen = new Set<string>();
    for (const item of this.allProducts()) {
      seen.add(item.category);
    }
    return Array.from(seen);
  });

  readonly hasMultipleCategories = computed(() => this.categories().length > 1);

  /** Up to 8 items for Home: featured items first (preserving sort order), then remaining items. */
  readonly featuredProducts = computed<readonly ProductItem[]>(() => {
    const items = this.allProducts();
    const featured = items.filter((p) => p.featured === true);
    const rest = items.filter((p) => p.featured !== true);
    return [...featured, ...rest].slice(0, 8);
  });

  readonly filteredProducts = computed<readonly ProductItem[]>(() => {
    const items = this.allProducts();
    const cat = this.selectedCategory();
    const q = this.searchQuery().trim().toLowerCase();

    return items.filter((item) => {
      if (this.hasMultipleCategories() && cat !== 'All' && item.category !== cat) {
        return false;
      }
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        (item.nameTa?.toLowerCase().includes(q) ?? false) ||
        item.category.toLowerCase().includes(q) ||
        (item.description?.toLowerCase().includes(q) ?? false)
      );
    });
  });

  setCategory(category: string): void {
    this.selectedCategory.set(category);
  }

  setSearchQuery(query: string): void {
    this.searchQuery.set(query);
  }

  resetFilters(): void {
    this.selectedCategory.set('All');
    this.searchQuery.set('');
  }
}
