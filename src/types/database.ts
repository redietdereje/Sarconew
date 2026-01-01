export interface CoffeeLot {
  id: string;
  lot_id: string;
  name: string;
  processing: string;
  region: string;
  grade: string;
  price_per_lb: number;
  inventory_bags: number;
  warehouse: string;
  score: number | null;
  notes: string | null;
  image_url: string | null;
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface SiteContent {
  id: string;
  section: string;
  content: string;
  updated_at: string;
  updated_by: string | null;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  subscribed_at: string;
  is_active: boolean;
}
