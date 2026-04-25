export type AdminRole = 'federal_admin' | 'regional_admin' | 'zone_admin' | 'city_admin' | 'woreda_admin';

export interface User {
  id: string;
  phone: string;
  email: string;
  full_name: string;
  role: AdminRole | 'citizen';
  language: string;
  admin_unit_id: string | null;
  is_verified: boolean;
}

export interface Issue {
  id: string;
  issue_number: string | null;
  title: string;
  description: string;
  category: string;
  address: string;
  reporter_id: string;
  status: 'reported' | 'verified' | 'assigned' | 'in_progress' | 'resolved';
  priority: 'low' | 'medium' | 'high' | 'urgent' | null;
  latitude: number;
  longitude: number;
  image_url: string;
  reported_at: string;
  updated_at: string;
  assigned_to?: string;
  assigned_by?: string;
  assigned_at?: string;
  region_name?: string;
  zone_name?: string;
  woreda_name?: string;
  reporter_name?: string;
}

export interface DashboardStats {
  total: number;
  pending: number;
  in_progress: number;
  completed: number;
}

export interface Technician {
  id: string;
  full_name: string;
  phone: string;
  is_active: boolean;
  active_assignments: number;
}
