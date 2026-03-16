// Comments selectors
import { RootState } from '../redux/store';
import { CommentState } from './CommentTypes';
import { Comment } from '../shared/defs/SharedTypes';

export const selectCommentState = (state: RootState): CommentState => state.comments;

export const selectAllComments = (state: RootState): Comment[] => state.comments.comments;

export const selectCommentById = (id: number) => (state: RootState): Comment | undefined =>
  state.comments.comments.find((c) => c.id === id);

export const selectCommentsByTask = (taskId: number) => (state: RootState): Comment[] =>
  state.comments.comments.filter((c) => c.taskId === taskId);

export const selectCommentsByAuthor = (authorId: number) => (state: RootState): Comment[] =>
  state.comments.comments.filter((c) => c.authorId === authorId);

export const selectCommentsLoading = (state: RootState): boolean => state.comments.isLoading;

export const selectCommentsError = (state: RootState): string | null => state.comments.error;

export const selectCommentCountByTask = (taskId: number) => (state: RootState): number =>
  state.comments.comments.filter((c) => c.taskId === taskId).length;
