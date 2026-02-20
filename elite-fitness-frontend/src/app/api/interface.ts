// src/types/auth.ts
export type UserRole = 'admin' | 'trainer' | 'receptionist' | 'member';

export interface User {
  _id: string;
  fullName: string;
  email: string;
  role: 'admin' | 'trainer' | 'receptionist' | 'member';
  contact?: string;
  status?: 'active' | 'inactive' | 'suspended';
  createdAt?: string;
  updatedAt?: string;
  __v?: number;
  // Additional fields that might be present or needed for UI
  membershipType?: string;
  membership?: 'premium' | 'standard' | 'basic';
  trainerName?: string;
  trainerEmail?: string;
  lastVisit?: string;
  specialization?: string[];
  experience?: string;
  certifications?: string[];
  rating?: number;
  activeClients?: number;
  availability?: string;
  trainer?: string;
  member?: string;
}

export interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (email: string, password: string, role: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

export interface UsersResponse {
  users: User[];
  total: number;
  page: number;
  totalPages: number;
}