// Authentication Service - handles all auth-related API calls
import { httpUtil } from '../shared/utils/HttpUtil';
import { User, Role, Permissions } from '../shared/defs/SharedTypes';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
  role: Role;
  permissions: Permissions;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
  roleId: number;
}

class AuthService {
  /**
   * Login user with email and password
   */
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    return httpUtil.post<LoginResponse>('/auth/login', credentials, false);
  }

  /**
   * Register new user
   */
  async register(credentials: RegisterCredentials): Promise<LoginResponse> {
    return httpUtil.post<LoginResponse>('/auth/register', credentials, false);
  }

  /**
   * Logout user
   */
  async logout(): Promise<void> {
    localStorage.removeItem('token');
  }

  /**
   * Get current user info
   */
  async getCurrentUser(): Promise<User> {
    return httpUtil.get<User>('/auth/me', true);
  }

  /**
   * Verify token
   */
  async verifyToken(): Promise<boolean> {
    try {
      await this.getCurrentUser();
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Refresh JWT token
   */
  async refreshToken(): Promise<string> {
    const response = await httpUtil.post<{ token: string }>('/auth/refresh', {}, true);
    return response.token;
  }

  /**
   * Get user roles
   */
  async getRoles(): Promise<Role[]> {
    return httpUtil.get<Role[]>('/roles', true);
  }

  /**
   * Get permissions for a role
   */
  async getPermissions(roleId: number): Promise<Permissions> {
    return httpUtil.get<Permissions>(`/permissions/role/${roleId}`, true);
  }
}

export const authService = new AuthService();
