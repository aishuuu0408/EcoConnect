
export type UserRole = 'CITIZEN' | 'ADMIN';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  ecoPoints: number;
  totalRecycledKg: number;
  avatar?: string;
}

export interface CollectionCenter {
  id: string;
  name: string;
  address: string;
  area: string;
  coordinates: { lat: number; lng: number };
  timings: string;
  contact: string;
}

export interface PickupRequest {
  id: string;
  userId: string;
  date: string;
  time: string;
  address: string;
  wasteType: string;
  estimatedWeight: number;
  status: 'PENDING' | 'SCHEDULED' | 'COMPLETED' | 'CANCELLED';
  createdAt: string;
}

export interface Reward {
  id: string;
  title: string;
  description: string;
  pointsRequired: number;
  type: 'COUPON' | 'DONATION' | 'MERCH';
  partner: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  image: string;
  category: string;
}
