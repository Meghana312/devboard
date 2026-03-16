// Projects selectors
import { RootState } from '../redux/store';
import { ProjectState } from './ProjectTypes';
import { Project } from '../shared/defs/SharedTypes';

export const selectProjectState = (state: RootState): ProjectState => state.projects;

export const selectAllProjects = (state: RootState): Project[] =>
  state.projects.projects;

export const selectSelectedProjectId = (state: RootState): number | null =>
  state.projects.selectedProjectId;

export const selectSelectedProject = (state: RootState): Project | undefined =>
  state.projects.projects.find((p) => p.id === state.projects.selectedProjectId);

export const selectProjectById = (id: number) => (state: RootState): Project | undefined =>
  state.projects.projects.find((p) => p.id === id);

export const selectProjectsLoading = (state: RootState): boolean =>
  state.projects.isLoading;

export const selectProjectsError = (state: RootState): string | null =>
  state.projects.error;

export const selectProjectsByStatus = (status: string) => (state: RootState): Project[] =>
  state.projects.projects.filter((p) => p.status === status);
