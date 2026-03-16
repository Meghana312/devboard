// Project Service - handles all project-related API calls
import { httpUtil } from '../shared/utils/HttpUtil';
import { Project, PaginatedResponse } from '../shared/defs/SharedTypes';

export interface CreateProjectInput {
  name: string;
  description: string;
  priority: string;
  tags?: string[];
}

export interface UpdateProjectInput {
  name?: string;
  description?: string;
  status?: string;
  priority?: string;
  tags?: string[];
}

class ProjectService {
  /**
   * Get all projects
   */
  async getProjects(page = 1, pageSize = 10): Promise<PaginatedResponse<Project>> {
    return httpUtil.get<PaginatedResponse<Project>>(
      `/projects?page=${page}&pageSize=${pageSize}`,
      true
    );
  }

  /**
   * Get project by ID
   */
  async getProject(id: number): Promise<Project> {
    return httpUtil.get<Project>(`/projects/${id}`, true);
  }

  /**
   * Create new project
   */
  async createProject(input: CreateProjectInput): Promise<Project> {
    return httpUtil.post<Project>('/projects', input, true);
  }

  /**
   * Update project
   */
  async updateProject(id: number, input: UpdateProjectInput): Promise<Project> {
    return httpUtil.put<Project>(`/projects/${id}`, input, true);
  }

  /**
   * Delete project
   */
  async deleteProject(id: number): Promise<void> {
    return httpUtil.delete<void>(`/projects/${id}`, true);
  }

  /**
   * Get projects by user
   */
  async getUserProjects(userId: number): Promise<Project[]> {
    return httpUtil.get<Project[]>(`/projects/user/${userId}`, true);
  }

  /**
   * Add user to project
   */
  async addProjectUser(projectId: number, userId: number): Promise<void> {
    return httpUtil.post<void>(`/projects/${projectId}/users/${userId}`, {}, true);
  }

  /**
   * Remove user from project
   */
  async removeProjectUser(projectId: number, userId: number): Promise<void> {
    return httpUtil.delete<void>(`/projects/${projectId}/users/${userId}`, true);
  }
}

export const projectService = new ProjectService();
