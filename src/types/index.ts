// User and Application Types
export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  createdAt: string;
}

export interface TenantApplication {
  id: string;
  userId: string;
  user: User;
  propertyId: string;
  property: Property;
  status: 'pending' | 'accepted' | 'rejected';
  submittedAt: string;
  documents: ApplicationDocument[];
  notes?: string;
}

export interface ApplicationDocument {
  id: string;
  name: string;
  type: string;
  url: string;
  uploadedAt: string;
}

// Property Types
export interface Property {
  id: string;
  title: string;
  description: string;
  location: string;
  rent: number;
  deposit: number;
  type: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  available: boolean;
  amenities: string[];
  images: string[];
  createdAt: string;
  updatedAt: string;
}

// Amenity Types
export interface Amenity {
  id: string;
  name: string;
  description?: string;
  icon?: string;
  createdAt: string;
  updatedAt: string;
}

// Permission Types
export interface Permission {
  id: string;
  name: string;
  description: string;
  resource: string;
  action: string;
  createdAt: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
  permissions: Permission[];
  createdAt: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Form Data Types
export interface PropertyFormData {
  title: string;
  description: string;
  location: string;
  rent: number;
  deposit: number;
  type: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  amenities: string[];
  images: File[];
}

export interface AmenityFormData {
  name: string;
  description: string;
  icon?: string;
}

export interface PermissionFormData {
  name: string;
  description: string;
  resource: string;
  action: string;
}

// Email Template Types
export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
  type: 'acceptance' | 'rejection';
  variables: string[];
}
