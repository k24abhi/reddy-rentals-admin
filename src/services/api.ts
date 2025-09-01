import type { 
  TenantApplication, 
  Property, 
  Amenity, 
  Permission, 
  AdminUser,
  ApiResponse,
  PaginatedResponse,
  PropertyFormData,
  AmenityFormData,
  PermissionFormData
} from '@/types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

class ApiService {
  private async request<T>(
    endpoint: string, 
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    const token = localStorage.getItem('admin_token');
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('API Request failed:', error);
      throw error;
    }
  }

  // Authentication
  async login(email: string, password: string): Promise<ApiResponse<{ token: string; user: AdminUser }>> {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async logout(): Promise<void> {
    localStorage.removeItem('admin_token');
  }

  // Tenant Applications
  async getTenantApplications(page = 1, limit = 10): Promise<PaginatedResponse<TenantApplication>> {
    return this.request(`/applications?page=${page}&limit=${limit}`);
  }

  async getTenantApplication(id: string): Promise<ApiResponse<TenantApplication>> {
    return this.request(`/applications/${id}`);
  }

  async acceptApplication(id: string, notes?: string): Promise<ApiResponse<TenantApplication>> {
    return this.request(`/applications/${id}/accept`, {
      method: 'POST',
      body: JSON.stringify({ notes }),
    });
  }

  async rejectApplication(id: string, notes?: string): Promise<ApiResponse<TenantApplication>> {
    return this.request(`/applications/${id}/reject`, {
      method: 'POST',
      body: JSON.stringify({ notes }),
    });
  }

  async downloadDocument(documentId: string): Promise<Blob> {
    const response = await fetch(`${API_BASE_URL}/documents/${documentId}/download`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('admin_token')}`,
      },
    });
    
    if (!response.ok) {
      throw new Error('Failed to download document');
    }
    
    return response.blob();
  }

  // Properties Management
  async getProperties(page = 1, limit = 10): Promise<PaginatedResponse<Property>> {
    return this.request(`/properties?page=${page}&limit=${limit}`);
  }

  async getProperty(id: string): Promise<ApiResponse<Property>> {
    return this.request(`/properties/${id}`);
  }

  async createProperty(data: PropertyFormData): Promise<ApiResponse<Property>> {
    const formData = new FormData();
    
    // Append text fields
    Object.entries(data).forEach(([key, value]) => {
      if (key === 'images') return; // Handle images separately
      if (key === 'amenities') {
        formData.append(key, JSON.stringify(value));
      } else {
        formData.append(key, value.toString());
      }
    });

    // Append images
    data.images.forEach((image, index) => {
      formData.append(`images`, image);
    });

    return this.request('/properties', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('admin_token')}`,
        // Don't set Content-Type for FormData
      },
      body: formData,
    });
  }

  async updateProperty(id: string, data: Partial<PropertyFormData>): Promise<ApiResponse<Property>> {
    return this.request(`/properties/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteProperty(id: string): Promise<ApiResponse<void>> {
    return this.request(`/properties/${id}`, {
      method: 'DELETE',
    });
  }

  // Amenities Management
  async getAmenities(): Promise<ApiResponse<Amenity[]>> {
    return this.request('/amenities');
  }

  async createAmenity(data: AmenityFormData): Promise<ApiResponse<Amenity>> {
    return this.request('/amenities', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateAmenity(id: string, data: Partial<AmenityFormData>): Promise<ApiResponse<Amenity>> {
    return this.request(`/amenities/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteAmenity(id: string): Promise<ApiResponse<void>> {
    return this.request(`/amenities/${id}`, {
      method: 'DELETE',
    });
  }

  // Permissions Management
  async getPermissions(): Promise<ApiResponse<Permission[]>> {
    return this.request('/permissions');
  }

  async createPermission(data: PermissionFormData): Promise<ApiResponse<Permission>> {
    return this.request('/permissions', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updatePermission(id: string, data: Partial<PermissionFormData>): Promise<ApiResponse<Permission>> {
    return this.request(`/permissions/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deletePermission(id: string): Promise<ApiResponse<void>> {
    return this.request(`/permissions/${id}`, {
      method: 'DELETE',
    });
  }

  // Admin Users
  async getAdminUsers(): Promise<ApiResponse<AdminUser[]>> {
    return this.request('/admin/users');
  }

  async updateAdminPermissions(userId: string, permissionIds: string[]): Promise<ApiResponse<AdminUser>> {
    return this.request(`/admin/users/${userId}/permissions`, {
      method: 'PUT',
      body: JSON.stringify({ permissionIds }),
    });
  }
}

export const apiService = new ApiService();
