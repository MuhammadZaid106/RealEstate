import { Property } from '@/types';

export const mockProperties: Property[] = [
  {
    id: 'glass-pavilion',
    title: 'The Glass Pavilion',
    subtitle: 'Bel Air Architectural Masterpiece',
    description: 'Perched atop the most prestigious ridge in Bel Air, this residence seamlessly blends the boundaries between indoor luxury and the natural landscape.',
    longDescription: 'Designed by world-renowned architect Julian Thorne, The Glass Pavilion stands as a testament to modern architectural ingenuity. Features include a triple-height atrium, hand-honed travertine floors, custom green oak cabinets, and a private wellness spa. Floor-to-ceiling glass panel walls open completely to connect the grand living spaces to a massive 80-foot infinity pool cascading into the Los Angeles skyline.',
    price: 24500000,
    type: 'mansion',
    location: 'Bel Air, Los Angeles, CA',
    primaryImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80'
    ],
    specs: { beds: 6, baths: 8, area: 12400, parking: 4, yearBuilt: 2024 },
    amenities: ['Infinity Pool', 'Private Spa', 'Home Theater', 'Wine Cellar', 'Automated Glass Walls', 'Travertine Floors'],
    featured: true,
    rating: 4.9,
    status: 'For Sale',
    pricePerShare: 2450000,
    reviews: [
      {
        id: 'r1',
        author: 'Alexander Vance',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&h=100&q=80',
        rating: 5,
        date: 'June 12, 2026',
        comment: 'An absolute masterpiece of modern design. The connection between the interior and the canyon view is unparalleled.'
      }
    ]
  },
  {
    id: 'meridian-villa',
    title: 'The Meridian Villa',
    subtitle: 'Classic Mediterranean Elegance',
    description: 'A minimalist white villa nestled in a lush green hillside overlooking Lake Como, Italy.',
    longDescription: 'Nestled on the western slopes of Lake Como, The Meridian Villa is a breathtaking tribute to contemporary Mediterranean architecture. The stone structures contrast beautifully with clean white geometric lines. A gorgeous crystal-clear heated pool sits adjacent to terraced gardens, offering a panoramic 180-degree view of the deep blue lake below. Fully automated climate and lighting ensure modern comfort.',
    price: 12450000,
    type: 'villa',
    location: 'Lake Como, Italy',
    primaryImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80'
    ],
    specs: { beds: 6, baths: 8, area: 8200, parking: 3, yearBuilt: 2022 },
    amenities: ['Lake Access', 'Private Dock', 'Infinity Pool', 'Terraced Gardens', 'Outdoor Kitchen'],
    featured: true,
    rating: 4.8,
    status: 'For Sale',
    pricePerShare: 1245000,
    reviews: [
      {
        id: 'r2',
        author: 'Eleanor Vance',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&h=100&q=80',
        rating: 5,
        date: 'May 10, 2026',
        comment: "Landly's discreet approach and deep understanding of the market made finding our summer residence in Italy a truly pleasant journey."
      }
    ]
  },
  {
    id: 'sky-pavilion',
    title: 'Sky Pavilion Penthouse',
    subtitle: 'Urban Sanctuary Above New York',
    description: 'A luxurious penthouse interior with expansive floor-to-ceiling windows overlooking a twilight Manhattan skyline.',
    longDescription: 'Sky Pavilion represents the peak of metropolitan luxury. High-end designer furniture, custom marble countertops, and moody architectural lighting curate an elevated private escape from Chelsea below. Double-height windows frame full vistas of the Empire State Building and Hudson River. Residents enjoy access to a 24-hour concierge, private elevator entry, and a rooftop sky lounge.',
    price: 18200000,
    type: 'penthouse',
    location: 'Chelsea, New York, NY',
    primaryImage: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80'
    ],
    specs: { beds: 4, baths: 5, area: 4500, parking: 2, yearBuilt: 2023 },
    amenities: ['Sky Lounge', 'Private Elevator', 'Smart Home Control', 'Concierge Service', 'Indoor Marble Spa'],
    featured: true,
    rating: 4.9,
    status: 'Exclusive Listing',
    pricePerShare: 1820000,
    reviews: [
      {
        id: 'r3',
        author: 'Marcus Thorne',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80',
        rating: 5,
        date: 'July 01, 2026',
        comment: 'The level of data and insight provided for our portfolio diversification was unmatched.'
      }
    ]
  },
  {
    id: 'desert-zenith',
    title: 'Desert Zenith',
    subtitle: 'Organic Mid-Century Sanctuary',
    description: 'A modern desert oasis estate in Palm Springs, CA, featuring low-profile organic architecture.',
    longDescription: 'Emulating the geological structures of Palm Springs, Desert Zenith blends cedar wood, architectural glass, and custom masonry. A quiet reflecting pond wraps around the living area. Sunset highlights the warm, natural timber materials and the quiet integration with the surrounding desert flora. The perfect architectural retreat for peaceful desert living.',
    price: 7800000,
    type: 'villa',
    location: 'Palm Springs, CA',
    primaryImage: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80'
    ],
    specs: { beds: 5, baths: 6, area: 6100, parking: 3, yearBuilt: 2021 },
    amenities: ['Reflecting Pond', 'Solar Array', 'Desert Firepit', 'Outdoor Shower', 'Chef Kitchen'],
    featured: true,
    rating: 4.7,
    status: 'For Sale',
    pricePerShare: 780000,
    reviews: [
      {
        id: 'r4',
        author: 'The Aris Family',
        avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=100&h=100&q=80',
        rating: 5,
        date: 'March 14, 2026',
        comment: 'Selling and buying was effortless. The architectural design of the house feels so connected to the Palm Springs spirit.'
      }
    ]
  },
  {
    id: 'zen-sanctuary',
    title: 'The Zen Sanctuary',
    subtitle: 'Minimalist Forest Estate',
    description: 'An elegant black timber and glass residence submerged in the quiet forests of Kyoto, Japan.',
    longDescription: 'Inspired by traditional Japanese tea house design, The Zen Sanctuary is a modern architectural masterpiece. Elevated above the forest floor by black steel pillars, the villa frames breathtaking seasonal views of red maple trees and bamboo grooves. Features private hot spring bath, sliding shoji-glass screen partitions, and a silent stone meditation platform.',
    price: 9300000,
    type: 'estate',
    location: 'Kyoto, Japan',
    primaryImage: 'https://images.unsplash.com/photo-1508333706533-1ab43ecb1606?auto=format&fit=crop&w=1200&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1508333706533-1ab43ecb1606?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1200&q=80'
    ],
    specs: { beds: 3, baths: 4, area: 4100, parking: 1, yearBuilt: 2023 },
    amenities: ['Onsen Bath', 'Meditation Pavilion', 'Tatami Living Area', 'Black Cedar Decks', 'Moss Garden'],
    featured: false,
    rating: 4.95,
    status: 'Exclusive Listing',
    pricePerShare: 930000,
    reviews: []
  },
  {
    id: 'azure-cliffside',
    title: 'Azure Cliffside Mansion',
    subtitle: 'Dramatic Ocean-Front Architecture',
    description: 'A spectacular glass-and-concrete structure perched over the rugged shores of Mallorca, Spain.',
    longDescription: 'Azure Cliffside defies gravity. Anchored straight into raw granite sea-cliffs, its double-cantilever layout creates an sensation of flying above the Mediterranean. An outdoor lounge with a perimeter-overflow glass pool blends directly with the horizon. Includes private funicular elevator down to a secluded rocky beach cove.',
    price: 32000000,
    type: 'mansion',
    location: 'Mallorca, Spain',
    primaryImage: 'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=1200&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'
    ],
    specs: { beds: 7, baths: 9, area: 15300, parking: 6, yearBuilt: 2025 },
    amenities: ['Private Funicular', 'Clifftop Glass Pool', 'Helipad Access', 'Subterranean Garage', 'Wine Grotto'],
    featured: false,
    rating: 4.9,
    status: 'For Sale',
    pricePerShare: 3200000,
    reviews: []
  },
  {
    id: 'monolith-estate',
    title: 'The Monolith',
    subtitle: 'Brutalist Masterpiece',
    description: 'Raw textured concrete and dark volcanic stone mansion nestled in Reykjavik, Iceland.',
    longDescription: 'A bold statement in architectural design, The Monolith uses raw-cast thermal concrete that matches the volcanic geography of Iceland. Double-insulated structural glass panels capture the Northern Lights. Features an indoor geothermal hot pool and clean, minimalist ashwood finishes throughout the gallery-like interior spaces.',
    price: 6400000,
    type: 'estate',
    location: 'Reykjavik, Iceland',
    primaryImage: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80'
    ],
    specs: { beds: 3, baths: 4, area: 5200, parking: 2, yearBuilt: 2023 },
    amenities: ['Geothermal Heated Pool', 'Floor Heating', 'Sauna & Cold Plunge', 'Glass Roof Observation Room'],
    featured: false,
    rating: 4.6,
    status: 'Under Contract',
    pricePerShare: 640000,
    reviews: []
  },
  {
    id: 'helix-penthouse',
    title: 'The Helix Penthouse',
    subtitle: 'Ultra-Modern Triplex',
    description: 'A triplex penthouse in Tokyo, Japan, featuring a monumental glass helix staircase.',
    longDescription: 'A landmark penthouse in the Roppongi skyline, The Helix Penthouse is constructed around a central sculptural glass helix staircase that spans three levels. Features custom cedar wood paneling, smart automated shades, and a private sky terrace offering views of Mount Fuji on clear days.',
    price: 15900000,
    type: 'penthouse',
    location: 'Roppongi, Tokyo, Japan',
    primaryImage: 'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=1200&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80'
    ],
    specs: { beds: 4, baths: 4.5, area: 4800, parking: 2, yearBuilt: 2024 },
    amenities: ['Helix Glass Stairs', 'Sky Deck', 'Mount Fuji Views', 'Bulletproof Glass', 'Japanese Tea Room'],
    featured: false,
    rating: 4.9,
    status: 'For Sale',
    pricePerShare: 1590000,
    reviews: []
  },
  {
    id: 'cascade-manor',
    title: 'Cascade Manor',
    subtitle: 'Modernist Waterfall Estate',
    description: 'An architectural villa situated directly over a natural cascade stream in Portland, Oregon.',
    longDescription: 'Integrating organically with a flowing forest stream, Cascade Manor utilizes bold cantilevers built right above a series of small, natural waterfalls. Constructed with native Douglas Fir beams and local basalt rock, the home sings with the soothing hum of flowing water. Floor-to-ceiling windows look straight into the moss-draped forest canopy.',
    price: 8900000,
    type: 'mansion',
    location: 'Portland, OR',
    primaryImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80'
    ],
    specs: { beds: 5, baths: 6, area: 7800, parking: 3, yearBuilt: 2023 },
    amenities: ['Creek Integration', 'Outdoor Fire Circle', 'Heated Fir Floors', 'Green Roof Garden', 'Detached Guest Pod'],
    featured: false,
    rating: 4.85,
    status: 'For Sale',
    pricePerShare: 890000,
    reviews: []
  },
  {
    id: 'aurora-estate',
    title: 'The Aurora Pavilion',
    subtitle: 'Scenic Nordic Sanctuary',
    description: 'Minimalist high-ceiling glass estate on a private fjord ledge in Tromsø, Norway.',
    longDescription: 'Situated directly under the auroral oval, The Aurora Pavilion is designed specifically for astronomical observation and high-end thermal comfort. The triple-glazed structural facade frames a mirror-like fjord. A geothermal wellness terrace features an outdoor hot tub and a traditional cedar sauna, looking straight out over snow-capped cliffs.',
    price: 11200000,
    type: 'estate',
    location: 'Tromsø, Norway',
    primaryImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    secondaryImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80'
    ],
    specs: { beds: 4, baths: 5, area: 6300, parking: 2, yearBuilt: 2024 },
    amenities: ['Fjord Ledge Deck', 'Hot Tub & Sauna', 'Triple Glass Insulation', 'Observatory Lounge'],
    featured: false,
    rating: 4.88,
    status: 'For Sale',
    pricePerShare: 1120000,
    reviews: []
  }
];
