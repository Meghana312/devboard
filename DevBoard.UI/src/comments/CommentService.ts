// Comment Service - handles all comment-related API calls
import { httpUtil } from '../shared/utils/HttpUtil';
import { Comment } from '../shared/defs/SharedTypes';

export interface CreateCommentInput {
  taskId: number;
  text: string;
}

export interface UpdateCommentInput {
  text: string;
}

class CommentService {
  /**
   * Get all comments for a task
   */
  async getTaskComments(taskId: number): Promise<Comment[]> {
    return httpUtil.get<Comment[]>(`/tasks/${taskId}/comments`, true);
  }

  /**
   * Get comment by ID
   */
  async getComment(id: number): Promise<Comment> {
    return httpUtil.get<Comment>(`/comments/${id}`, true);
  }

  /**
   * Create new comment
   */
  async createComment(input: CreateCommentInput): Promise<Comment> {
    return httpUtil.post<Comment>('/comments', input, true);
  }

  /**
   * Update comment
   */
  async updateComment(id: number, input: UpdateCommentInput): Promise<Comment> {
    return httpUtil.put<Comment>(`/comments/${id}`, input, true);
  }

  /**
   * Delete comment
   */
  async deleteComment(id: number): Promise<void> {
    return httpUtil.delete<void>(`/comments/${id}`, true);
  }
}

export const commentService = new CommentService();

// Alias for consistent API across services
export const commentsService = {
  create: (input: { content: string; taskId: number }): Promise<Comment> =>
    httpUtil.post<Comment>('/comments', { content: input.content, taskId: input.taskId }, true),
  delete: (id: number): Promise<void> =>
    commentService.deleteComment(id),
};