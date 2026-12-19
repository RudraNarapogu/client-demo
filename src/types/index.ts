export type CategoryId =
  | 'weddings'
  | 'pre-wedding'
  | 'portraits'
  | 'maternity'
  | 'newborn'
  | 'family'
  | 'events'
  | 'fashion'
  | 'products';

export interface CategoryInfo {
  id: CategoryId;
  route: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  heroImage: string;
  galleryImages: string[];
  features: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: CategoryId | 'all';
  client: string;
  year: string;
  location: string;
  imageUrl: string;
  aspectRatio: string;
  description: string;
  specs: {
    camera: string;
    lens: string;
    exposure: string;
    iso: string;
  };
}

export interface ReelItem {
  id: string;
  number: string;
  title: string;
  location: string;
  imageUrl: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  clientNames: string;
  eventTitle: string;
  location: string;
  quote: string;
  date: string;
  avatarUrl: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface ServicePackage {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  duration: string;
  features: string[];
  recommendedFor: string;
}

export interface FilmItem {
  id: string;
  title: string;
  category: string;
  duration: string;
  location: string;
  thumbnailUrl: string;
  videoUrl?: string;
  description: string;
}

export interface BookingRequest {
  name: string;
  email: string;
  phone: string;
  packageId: string;
  preferredDate: string;
  eventLocation: string;
  photographyService: string;
  projectBrief: string;
  estimatedQuote?: string;
}

export interface ContactMessage {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  timestamp: string;
}
