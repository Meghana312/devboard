import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Typography, Button } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AddIcon from '@mui/icons-material/Add';
import {
  fetchTasksRequest,
  BoardColumnComponent,
  TaskModalComponent,
  selectTasksLoading,
} from '../tasks';
import { selectProjectById } from '../projects';
import { selectIsAuthenticated, selectUser } from '../auth';
import { NavbarViewComponent } from '../shared/components/NavbarViewComponent';
import { SidebarComponent } from '../shared/components/SidebarComponent';
import { Task, THEME_PALETTE } from '../shared/defs/SharedTypes';
import { logout } from '../auth';

const DRAWER_WIDTH = 280;
const STATUSES: Task['status'][] = ['New', 'Active', 'Resolved', 'Testing', 'Closed'];

export const ProjectBoardPage: React.FC = () => {
  const { projectId: projectIdParam } = useParams<{ projectId: string }>();
  const projectId = parseInt(projectIdParam || '0', 10);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const user = useSelector(selectUser);
  const project = useSelector(selectProjectById(projectId));
  const isLoading = useSelector(selectTasksLoading);

  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) navigate('/login');
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    if (projectId) dispatch(fetchTasksRequest(projectId));
  }, [projectId, dispatch]);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedTask(null), 300);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh', backgroundColor: THEME_PALETTE.dark1 }}>

      {/* Navbar — fixed at top */}
      <Box sx={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100 }}>
        <NavbarViewComponent userName={user?.name || null} onLogout={handleLogout} />
      </Box>

      {/* Body — sidebar + content side by side */}
      <Box sx={{ display: 'flex', flex: 1, mt: '64px' }}>

        {/* Sidebar — fixed left */}
        <Box sx={{ position: 'fixed', top: '64px', left: 0, bottom: 0, width: `${DRAWER_WIDTH}px`, zIndex: 99 }}>
          <SidebarComponent />
        </Box>

        {/* Main content — offset by sidebar width */}
        <Box
          sx={{
            ml: `${DRAWER_WIDTH}px`,
            flex: 1,
            minHeight: 'calc(100vh - 64px)',
            backgroundColor: THEME_PALETTE.dark1,
            p: 3,
            overflowX: 'hidden',
            boxSizing: 'border-box',
          }}
        >
          {!project ? (
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
              <Typography sx={{ color: THEME_PALETTE.textDim }}>Project not found</Typography>
            </Box>
          ) : (
            <>
              {/* Header */}
              <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <Box>
                  <Button
                    startIcon={<ArrowBackIcon />}
                    onClick={() => navigate('/home')}
                    sx={{
                      color: THEME_PALETTE.textDim,
                      mb: 1,
                      fontFamily: 'Nunito, sans-serif',
                      '&:hover': { color: THEME_PALETTE.peach },
                    }}
                  >
                    Back to Projects
                  </Button>
                  <Typography
                    variant="h4"
                    sx={{
                      color: THEME_PALETTE.text,
                      fontWeight: 800,
                      fontFamily: 'Nunito, sans-serif',
                      mb: 0.5,
                    }}
                  >
                    {project.name}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: THEME_PALETTE.textDim, fontFamily: 'Nunito, sans-serif' }}
                  >
                    {project.description}
                  </Typography>
                </Box>
              </Box>

              {/* Kanban Board */}
              {isLoading ? (
                <Typography sx={{ color: THEME_PALETTE.textDim }}>Loading tasks...</Typography>
              ) : (
                <Box
                  sx={{
                    display: 'flex',
                    gap: 2,
                    overflowX: 'auto',
                    pb: 2,
                    height: 'calc(100vh - 220px)',
                    alignItems: 'flex-start',
                  }}
                >
                  {STATUSES.map((status) => (
                    <BoardColumnComponent
                      key={status}
                      status={status}
                      projectId={projectId}
                      onTaskClick={handleTaskClick}
                      canDelete={true}
                      canMove={true}
                    />
                  ))}
                </Box>
              )}
            </>
          )}
        </Box>
      </Box>

      {/* Task Modal */}
      <TaskModalComponent
        task={selectedTask}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </Box>
  );
};