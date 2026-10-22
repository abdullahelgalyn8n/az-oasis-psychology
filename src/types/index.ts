export type PageId =
  | 'home'
  | 'about'
  | 'continuing-education'
  | 'creativity-innovation'
  | 'community-wellness'
  | 'content-knowledge'
  | 'research'
  | 'events'
  | 'membership'
  | 'shop';

export type Language = 'en' | 'ar';

export interface Product {
  id: string;
  title: string;
  arabicTitle?: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  description: string;
  arabicDescription?: string;
  rating?: number;
  reviewsCount?: number;
  author?: string;
  isSale?: boolean;
  featured?: boolean;
  badge?: string;
  format?: 'Digital PDF' | 'Hardcover' | 'Paperback' | 'Therapeutic Deck' | 'Workbook';
  pages?: number;
  isbn?: string;
  tags?: string[];
  tableOfContents?: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface EventItem {
  id: string;
  title: string;
  arabicTitle?: string;
  time: string;
  location: string;
  day: string;
  month: string;
  year?: string;
  description: string;
  arabicDescription?: string;
  status: 'happening' | 'upcoming' | 'expired';
  image?: string;
  category?: string;
  speaker?: string;
  capacity?: string;
}

export interface PodcastEpisode {
  id: string;
  title: string;
  arabicTitle?: string;
  episodeNumber: number;
  duration: string;
  date: string;
  description: string;
  arabicDescription?: string;
  audioUrl?: string;
  guest?: string;
  topics?: string[];
}

export interface Internship {
  id: string;
  title: string;
  arabicTitle?: string;
  duration: string;
  description: string;
  arabicDescription?: string;
  curriculum: string[];
  prerequisites: string;
  certification?: string;
  mode?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  arabicQuote?: string;
  author: string;
  role: string;
  location: string;
  avatar?: string;
  rating?: number;
}
