export type UserRole = "customer" | "provider" | "admin";
export type BookingStatus = "pending" | "confirmed" | "rejected" | "completed" | "cancelled";
export type ServiceCategory = 
  | "plumbing" 
  | "electrical" 
  | "cleaning" 
  | "gardening" 
  | "painting" 
  | "carpentry" 
  | "moving" 
  | "beauty" 
  | "catering" 
  | "other";

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  phone?: string;
  avatar_url?: string;
  bio?: string;
  role: UserRole;
  location?: string;
  created_at: string;
  updated_at: string;
}

export interface Service {
  id: string;
  provider_id: string;
  title: string;
  description?: string;
  category: ServiceCategory;
  price: number;
  price_type: "fixed" | "hourly" | "quote";
  location?: string;
  image_url?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  provider?: Profile;
}

export interface Booking {
  id: string;
  customer_id: string;
  service_id: string;
  provider_id: string;
  status: BookingStatus;
  scheduled_at?: string;
  notes?: string;
  total_price: number;
  created_at: string;
  updated_at: string;
  customer?: Profile;
  service?: Service;
  provider?: Profile;
}

export interface Message {
  id: string;
  booking_id: string;
  sender_id: string;
  content: string;
  is_read: boolean;
  created_at: string;
  sender?: Profile;
}

export interface Review {
  id: string;
  booking_id: string;
  reviewer_id: string;
  provider_id: string;
  rating: number;
  comment?: string;
  created_at: string;
  reviewer?: Profile;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon?: string;
  is_active: boolean;
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message?: string;
  type: "info" | "success" | "warning" | "error";
  is_read: boolean;
  created_at: string;
}