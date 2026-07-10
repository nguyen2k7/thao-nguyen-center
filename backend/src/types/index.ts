export interface User {
  id: number;
  email: string;
  password_hash: string;
  full_name: string;
  phone?: string;
  date_of_birth?: string;
  role: 'student' | 'teacher' | 'admin';
  created_at: string;
  updated_at: string;
}

export interface Course {
  id: number;
  name: string;
  code: string;
  description?: string;
  language: string;
  duration_hours?: number;
  level?: string;
  created_at: string;
  updated_at: string;
}

export interface Class {
  id: number;
  course_id: number;
  class_code: string;
  teacher_id: number;
  schedule_day?: string;
  start_time?: string;
  end_time?: string;
  class_format: 'offline' | 'online' | 'hybrid';
  tuition_fee: number;
  max_students: number;
  current_students: number;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface Registration {
  id: number;
  user_id: number;
  class_id: number;
  registration_code: string;
  desired_format: 'offline' | 'online' | 'hybrid';
  current_level?: string;
  status: 'pending' | 'confirmed' | 'rejected' | 'completed';
  created_at: string;
  updated_at: string;
}

export interface AuthRequest {
  email: string;
  password: string;
}

export interface JwtPayload {
  id: number;
  email: string;
  role: string;
}
