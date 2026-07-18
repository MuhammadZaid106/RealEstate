import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Property, CartItem } from '@/types';

interface FilterState {
  location: string;
  type: string;
  priceRange: [number, number]; // [min, max]
  searchQuery: string;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'rating';
}

interface CartStore {
  cart: CartItem[];
  filters: FilterState;
  searchOpen: boolean;
  cartOpen: boolean;
  
  // Cart Actions
  addToCart: (property: Property, sharePercentage?: number, tourDate?: string) => void;
  removeFromCart: (propertyId: string) => void;
  updateQuantity: (propertyId: string, quantity: number) => void;
  updateShare: (propertyId: string, sharePercentage: number) => void;
  updateTourDate: (propertyId: string, tourDate: string) => void;
  clearCart: () => void;
  
  // Filter Actions
  setFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  resetFilters: () => void;
  
  // UI Actions
  setSearchOpen: (open: boolean) => void;
  setCartOpen: (open: boolean) => void;
}

const initialFilters: FilterState = {
  location: '',
  type: 'all',
  priceRange: [0, 40000000],
  searchQuery: '',
  sortBy: 'featured',
};

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      cart: [],
      filters: initialFilters,
      searchOpen: false,
      cartOpen: false,

      // Cart Actions
      addToCart: (property, sharePercentage = 100, tourDate) =>
        set((state) => {
          const existingItemIndex = state.cart.findIndex(
            (item) => item.property.id === property.id
          );

          if (existingItemIndex > -1) {
            const newCart = [...state.cart];
            newCart[existingItemIndex] = {
              ...newCart[existingItemIndex],
              quantity: newCart[existingItemIndex].quantity + 1,
              sharePercentage,
              tourDate,
            };
            return { cart: newCart, cartOpen: true };
          }

          return {
            cart: [...state.cart, { property, quantity: 1, sharePercentage, tourDate }],
            cartOpen: true, // open cart drawer on add
          };
        }),

      removeFromCart: (propertyId) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.property.id !== propertyId),
        })),

      updateQuantity: (propertyId, quantity) =>
        set((state) => ({
          cart: state.cart.map((item) =>
            item.property.id === propertyId ? { ...item, quantity: Math.max(1, quantity) } : item
          ),
        })),

      updateShare: (propertyId, sharePercentage) =>
        set((state) => ({
          cart: state.cart.map((item) =>
            item.property.id === propertyId ? { ...item, sharePercentage } : item
          ),
        })),

      updateTourDate: (propertyId, tourDate) =>
        set((state) => ({
          cart: state.cart.map((item) =>
            item.property.id === propertyId ? { ...item, tourDate } : item
          ),
        })),

      clearCart: () => set({ cart: [] }),

      // Filter Actions
      setFilter: (key, value) =>
        set((state) => ({
          filters: {
            ...state.filters,
            [key]: value,
          },
        })),

      resetFilters: () => set({ filters: initialFilters }),

      // UI Actions
      setSearchOpen: (open) => set({ searchOpen: open }),
      setCartOpen: (open) => set({ cartOpen: open }),
    }),
    {
      name: 'landly-cart-storage',
      partialize: (state) => ({ cart: state.cart }), // only persist cart items
    }
  )
);
