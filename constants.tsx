
import { CollectionCenter, Reward, BlogPost } from './types';

export const CHENNAI_AREAS = [
  'T Nagar', 'Anna Nagar', 'Velachery', 'Tambaram', 'Adyar', 'OMR', 'Mylapore', 'Besant Nagar', 'Nungambakkam', 'Perungudi'
];

export const MOCK_CENTERS: CollectionCenter[] = [
  {
    id: '1',
    name: 'GreenEarth Velachery',
    address: '12, Bypass Road, Velachery, Chennai - 600042',
    area: 'Velachery',
    coordinates: { lat: 12.9784, lng: 80.2184 },
    timings: '09:00 AM - 06:00 PM',
    contact: '+91 98765 43210'
  },
  {
    id: '2',
    name: 'EcoCycle Anna Nagar',
    address: '45, 2nd Avenue, Anna Nagar East, Chennai - 600102',
    area: 'Anna Nagar',
    coordinates: { lat: 13.0850, lng: 80.2101 },
    timings: '10:00 AM - 07:00 PM',
    contact: '+91 98765 43211'
  },
  {
    id: '3',
    name: 'Sustainable Hub OMR',
    address: 'Rajiv Gandhi IT Expressway, Thoraipakkam, Chennai - 600097',
    area: 'OMR',
    coordinates: { lat: 12.9350, lng: 80.2312 },
    timings: '08:00 AM - 05:00 PM',
    contact: '+91 98765 43212'
  },
  {
    id: '4',
    name: 'City Recycle T-Nagar',
    address: 'Gopathi Narayanaswami Chetty Rd, T Nagar, Chennai - 600017',
    area: 'T Nagar',
    coordinates: { lat: 13.0418, lng: 80.2341 },
    timings: '09:00 AM - 08:00 PM',
    contact: '+91 98765 43213'
  }
];

export const MOCK_REWARDS: Reward[] = [
  {
    id: 'r1',
    title: '₹500 Amazon Gift Card',
    description: 'Get a 500 INR voucher for your next Amazon purchase.',
    pointsRequired: 1000,
    type: 'COUPON',
    partner: 'Amazon'
  },
  {
    id: 'r2',
    title: 'Plant 5 Trees',
    description: 'We will plant 5 saplings in Chennai city in your name.',
    pointsRequired: 500,
    type: 'DONATION',
    partner: 'Green Chennai Trust'
  },
  {
    id: 'r3',
    title: 'Free Coffee @ Cafe Coffee Day',
    description: 'One free cappuccino at any CCD outlet in Chennai.',
    pointsRequired: 200,
    type: 'COUPON',
    partner: 'CCD'
  }
];

export const MOCK_BLOGS: BlogPost[] = [
  {
    id: 'b1',
    title: 'The Hidden Dangers of E-Waste in Our Homes',
    excerpt: 'Electronic waste contains toxic substances that can harm our health and the environment if not disposed of correctly.',
    content: 'Full article content about e-waste hazards...',
    author: 'Dr. Aruna S.',
    date: 'Oct 15, 2023',
    image: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&q=80&w=800',
    category: 'Environment'
  },
  {
    id: 'b2',
    title: 'How Chennai is Leading the Recycling Revolution',
    excerpt: 'Chennai residents have recycled over 50 tons of e-waste this year using digital platforms.',
    content: 'Story about community success...',
    author: 'Karthik Raja',
    date: 'Nov 02, 2023',
    image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=800',
    category: 'Local'
  }
];
