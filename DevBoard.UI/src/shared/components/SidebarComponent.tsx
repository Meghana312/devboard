import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { selectAllProjects } from '../../projects';
import { SidebarViewComponent } from './SidebarViewComponent';

export const SidebarComponent: React.FC = () => {
  const navigate = useNavigate();
  const { projectId } = useParams<{ projectId: string }>();
  const projects = useSelector(selectAllProjects);

  const currentProjectId = projectId ? parseInt(projectId, 10) : undefined;

  const handleNavigateHome = () => {
    navigate('/home');
  };

  const handleNavigateProject = (projectId: number) => {
    navigate(`/project/${projectId}`);
  };

  return (
    <SidebarViewComponent
      projects={projects}
      currentProjectId={currentProjectId}
      onNavigateHome={handleNavigateHome}
      onNavigateProject={handleNavigateProject}
    />
  );
};