// Tasks selectors
import { RootState } from '../redux/store';
import { TaskState } from './TaskTypes';
import { Task } from '../shared/defs/SharedTypes';

export const selectTaskState = (state: RootState): TaskState => state.tasks;

export const selectAllTasks = (state: RootState): Task[] => state.tasks.tasks;

export const selectTaskById = (id: number) => (state: RootState): Task | undefined =>
  state.tasks.tasks.find((t) => t.id === id);

export const selectTasksByStatus = (status: Task['status']) => (state: RootState): Task[] =>
  state.tasks.tasks.filter((t) => t.status === status);

export const selectTasksByProject = (projectId: number) => (state: RootState): Task[] =>
  state.tasks.tasks.filter((t) => t.projectId === projectId);

export const selectTasksByAssignee = (username: string) => (state: RootState): Task[] =>
  state.tasks.tasks.filter((t) => t.assignedTo === username);

export const selectTasksLoading = (state: RootState): boolean => state.tasks.isLoading;

export const selectTasksError = (state: RootState): string | null => state.tasks.error;

export const selectTasksByProjectAndStatus = (projectId: number, status: Task['status']) => (
  state: RootState
): Task[] =>
  state.tasks.tasks.filter((t) => t.projectId === projectId && t.status === status);

export const selectTasksPrioritized = (projectId: number) => (state: RootState): Task[] => {
  const priorityOrder = { Critical: 0, High: 1, Medium: 2, Low: 3 };
  return state.tasks.tasks
    .filter((t) => t.projectId === projectId)
    .sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
};
