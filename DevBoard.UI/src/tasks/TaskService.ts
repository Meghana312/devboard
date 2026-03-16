// Task Service - handles all task-related API calls
import { httpUtil } from '../shared/utils/HttpUtil';
import { Task } from '../shared/defs/SharedTypes';

export interface CreateTaskInput {
  projectId: number;
  title: string;
  description: string;
  priority: Task['priority'];
  dueDate: string;
  assignedTo: number;
  tags?: string[];
}

export interface UpdateTaskInput {
  title?: string;
  description?: string;
  status?: Task['status'];
  priority?: Task['priority'];
  dueDate?: string;
  assignedTo?: number;
  tags?: string[];
}

class TaskService {
  /**
   * Get all tasks for a project
   */
  async getProjectTasks(projectId: number): Promise<Task[]> {
    return httpUtil.get<Task[]>(`/tasks/project/${projectId}`, true);
  }
  /**
   * Get task by ID
   */
  async getTask(id: number): Promise<Task> {
    return httpUtil.get<Task>(`/tasks/${id}`, true);
  }

  /**
   * Create new task
   */
  async createTask(input: CreateTaskInput): Promise<Task> {
    return httpUtil.post<Task>('/tasks', input, true);
  }

  /**
   * Update task
   */
  async updateTask(id: number, input: UpdateTaskInput): Promise<Task> {
    return httpUtil.put<Task>(`/tasks/${id}`, input, true);
  }

  /**
   * Delete task
   */
  async deleteTask(id: number): Promise<void> {
    return httpUtil.delete<void>(`/tasks/${id}`, true);
  }

  /**
   * Move task to different status
   */
  async moveTask(id: number, status: Task['status']): Promise<Task> {
    return httpUtil.patch<Task>(`/tasks/${id}/move`, { status }, true);
  }

  /**
   * Get tasks assigned to user
   */
  async getUserTasks(userId: number): Promise<Task[]> {
    return httpUtil.get<Task[]>(`/users/${userId}/tasks`, true);
  }

  /**
   * Get tasks by status in a project
   */
  async getTasksByStatus(projectId: number, status: Task['status']): Promise<Task[]> {
    return httpUtil.get<Task[]>(`/projects/${projectId}/tasks?status=${status}`, true);
  }
}

export const taskService = new TaskService();
