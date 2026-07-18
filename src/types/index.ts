export interface PropertyReview {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
}

export interface PropertySpecs {
  beds: number;
  baths: number;
  area: number; // In square feet
  parking?: number;
  yearBuilt?: number;
}

export interface Property {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  price: number;
  type: 'villa' | 'penthouse' | 'mansion' | 'estate';
  location: string;
  primaryImage: string;
  secondaryImage: string; // Used for secondary hover crossfade
  gallery: string[];       // Full slideshow gallery
  specs: PropertySpecs;
  amenities: string[];
  featured: boolean;
  rating: number;
  reviews: PropertyReview[];
  status: 'For Sale' | 'Exclusive Listing' | 'Under Contract';
  pricePerShare?: number; // Optional fractional share cost (e.g. 10% ownership)
}

export interface CartItem {
  property: Property;
  quantity: number;
  sharePercentage?: number; // e.g. 10%, 25%, 100% (fractional share buying)
  tourDate?: string;        // Booking virtual/private tour
}
