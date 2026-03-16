// Common types shared across the application

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

export interface ApiError {
  message: string;
  status: number;
  code?: string;
}

export interface PaginationParams {
  page: number;
  pageSize: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}

// User and Auth related types
export interface User {
  id: number;
  name: string;
  email: string;
  roleId: number;
}

export interface Role {
  id: number;
  name: string;
}

export interface Permissions {
  [key: string]: {
    [permission: string]: boolean;
  };
}

// Project and Task related types
export interface Project {
  id: number;
  name: string;
  description: string;
  status: string;
  createdBy: number;
  createdDate: string;
  owner: number;
  priority: string;
  tags: string[];
}

export interface Task {
  id: number;
  title: string;
  description?: string;
  status: 'New' | 'Active' | 'Resolved' | 'Testing' | 'Closed';
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  projectId: number;
  assignedTo?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  comments: Comment[];
}

export interface Comment {
  id: number;
  taskId?: number;
  content: string;
  createdBy: string;
  createdAt: string;
}

// Theme color palette
export const THEME_PALETTE = {
  dark1: '#312C51',
  dark2: '#48426D',
  peach: '#F0C38E',
  salmon: '#F1AA9B',
  text: '#F5F0FF',
  textDim: '#B8B0D8',
  border: '#6B6486',
  lavender: '#B19CD9',
  lavenderLight: '#D4B5F0',
  yellow: '#FFD970',
  success: '#4CAF50',
  error: '#F44336',
  warning: '#FF9800',
  info: '#2196F3',
} as const;

export type ThemePalette = typeof THEME_PALETTE;
