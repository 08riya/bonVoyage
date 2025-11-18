export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  bio?: string;
  preferences: {
    currency: string;
    language: string;
    notifications: boolean;
  };
  isEmailVerified: boolean;
  createdAt: string;
  tripsCount?: number;
}

export interface Location {
  city: string;
  country: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface Accommodation {
  name?: string;
  type?: 'hotel' | 'hostel' | 'apartment' | 'resort' | 'camping' | 'other';
  address?: string;
  cost?: number;
}

export interface Activity {
  _id?: string;
  name: string;
  description?: string;
  date: string;
  cost?: number;
  category: 'sightseeing' | 'food' | 'transport' | 'entertainment' | 'shopping' | 'other';
}

export interface Destination {
  _id?: string;
  name: string;
  location: Location;
  startDate: string;
  endDate: string;
  accommodation?: Accommodation;
  activities: Activity[];
  notes?: string;
  photos?: string[];
}

export interface Budget {
  total?: number;
  spent: number;
  currency: string;
}

export interface Trip {
  _id: string;
  title: string;
  description?: string;
  user: User;
  destinations: Destination[];
  startDate: string;
  endDate: string;
  budget?: Budget;
  status: 'planning' | 'confirmed' | 'ongoing' | 'completed' | 'cancelled';
  isPublic: boolean;
  tags: string[];
  coverImage?: string;
  createdAt: string;
  updatedAt: string;
  duration?: number;
  budgetRemaining?: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  count?: number;
  total?: number;
  pages?: number;
  currentPage?: number;
  errors?: any[];
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  sort?: string;
}

export interface TripFilters extends PaginationParams {
  status?: string;
}

export interface DestinationFilters extends PaginationParams {
  country?: string;
  city?: string;
}

export interface SearchParams extends PaginationParams {
  q?: string;
}

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => Promise<void>;
}

export interface FormErrors {
  [key: string]: string;
}

