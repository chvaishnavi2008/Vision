export interface EyewearProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  reviews: number;
  category: "Sunglasses" | "Optical" | "Blue-Light";
  image: string; // fallback stylized graphics or placeholders
  colorOptions: string[];
  material: string;
  weight: string;
  lensFeature: string;
}

export interface CartItem {
  product: EyewearProduct;
  quantity: number;
  selectedColor: string;
}

export interface Booking {
  id: string;
  name: string;
  email: string;
  date: string;
  time: string;
  serviceType: string;
  location: string;
  status: "Confirmed" | "Pending";
}

export type LanguageCode = "en" | "fr" | "jp" | "it";

export interface TranslationSet {
  brandName: string;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaBuy: string;
  heroCtaTry: string;
  sectionFeatures: string;
  sectionTryOn: string;
  sectionProducts: string;
  sectionStats: string;
  sectionLocator: string;
  sectionBooking: string;
  sectionTestimonials: string;
  sectionAdmin: string;
  addedToCart: string;
  addedToWishlist: string;
  checkoutSuccess: string;
}
