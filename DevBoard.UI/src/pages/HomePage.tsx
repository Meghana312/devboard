import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Box, Typography, Button, Grid, Card, CardContent,
  Dialog, DialogTitle, DialogContent, DialogActions, TextField
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { selectAllProjects, fetchProjectsRequest, selectProjectsLoading, createProjectRequest } from '../projects';
import { selectIsAuthenticated, selectUser } from '../auth';
import { NavbarViewComponent } from '../shared/components/NavbarViewComponent';
import { SidebarComponent } from '../shared/components/SidebarComponent';
import { THEME_PALETTE } from '../shared/defs/SharedTypes';
import { logout } from '../auth';

const DRAWER_WIDTH = 280;

export const HomePage: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const user = useSelector(selectUser);
  const projects = useSelector(selectAllProjects);
  const isLoading = useSelector(selectProjectsLoading);

  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectDesc, setNewProjectDesc] = useState('');

  useEffect(() => {
    if (!isAuthenticated) navigate('/login');
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    dispatch(fetchProjectsRequest());
  }, [dispatch]);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const handleProjectClick = (projectId: number) => {
    navigate(`/project/${projectId}`);
  };

  const handleCreateProject = () => {
    if (!newProjectName.trim()) return;
    dispatch(createProjectRequest(newProjectName, newProjectDesc, 'Medium'));
    setNewProjectName('');
    setNewProjectDesc('');
    setCreateDialogOpen(false);
  };

  const inputSx = {
    mb: 2,
    '& .MuiOutlinedInput-notchedOutline': { borderColor: THEME_PALETTE.border },
    '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': { borderColor: THEME_PALETTE.peach },
    input: { color: THEME_PALETTE.text },
    textarea: { color: THEME_PALETTE.text },
    label: { color: THEME_PALETTE.textDim },
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh', backgroundColor: THEME_PALETTE.dark1 }}>

      {/* Navbar — fixed at top */}
      <Box sx={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100 }}>
        <NavbarViewComponent userName={user?.name || null} onLogout={handleLogout} />
      </Box>

      {/* Body — below navbar */}
      <Box sx={{ display: 'flex', flex: 1, mt: '64px' }}>

        {/* Sidebar — fixed left */}
        <Box sx={{ position: 'fixed', top: '64px', left: 0, bottom: 0, width: `${DRAWER_WIDTH}px`, zIndex: 99 }}>
          <SidebarComponent />
        </Box>

        {/* Main content — offset by sidebar */}
        <Box
          sx={{
            ml: `${DRAWER_WIDTH}px`,
            flex: 1,
            minHeight: 'calc(100vh - 64px)',
            backgroundColor: THEME_PALETTE.dark1,
            p: 3,
            overflowY: 'auto',
            boxSizing: 'border-box',
          }}
        >
          {/* Header */}
          <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography
              variant="h4"
              sx={{ color: THEME_PALETTE.text, fontWeight: 800, fontFamily: 'Nunito, sans-serif' }}
            >
              Projects
            </Typography>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => setCreateDialogOpen(true)}
              sx={{
                backgroundColor: THEME_PALETTE.peach,
                color: THEME_PALETTE.dark1,
                fontFamily: 'Nunito, sans-serif',
                fontWeight: 700,
                borderRadius: '10px',
                '&:hover': { backgroundColor: THEME_PALETTE.salmon },
              }}
            >
              New Project
            </Button>
          </Box>

          {/* Projects grid */}
          {isLoading ? (
            <Typography sx={{ color: THEME_PALETTE.textDim }}>Loading projects...</Typography>
          ) : projects.length > 0 ? (
            <Grid container spacing={3}>
              {projects.map((project) => (
                <Grid item xs={12} sm={6} md={4} key={project.id}>
                  <Card
                    onClick={() => handleProjectClick(project.id)}
                    sx={{
                      backgroundColor: THEME_PALETTE.dark2,
                      border: `1px solid ${THEME_PALETTE.border}`,
                      borderRadius: '14px',
                      cursor: 'pointer',
                      position: 'relative',
                      overflow: 'hidden',
                      transition: 'all 0.2s ease',
                      '&:hover': {
                        borderColor: THEME_PALETTE.peach,
                        transform: 'translateY(-4px)',
                        boxShadow: `0 8px 24px rgba(240,195,142,0.15)`,
                      },
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: '3px',
                        background: `linear-gradient(to right, ${THEME_PALETTE.peach}, ${THEME_PALETTE.salmon})`,
                      }
                    }}
                  >
                    <CardContent sx={{ p: 2.5 }}>
                      <Typography
                        variant="h6"
                        sx={{ color: THEME_PALETTE.text, fontWeight: 700, fontFamily: 'Nunito, sans-serif', mb: 1 }}
                      >
                        {project.name}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: THEME_PALETTE.textDim, mb: 2, minHeight: '40px', lineHeight: 1.6 }}
                      >
                        {project.description || 'No description'}
                      </Typography>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Box
                          sx={{
                            fontSize: '11px',
                            fontWeight: 600,
                            px: 1.5,
                            py: 0.5,
                            borderRadius: '20px',
                            backgroundColor: 'rgba(240,195,142,0.15)',
                            color: THEME_PALETTE.peach,
                          }}
                        >
                          {project.status || 'active'}
                        </Box>
                        <Typography variant="caption" sx={{ color: THEME_PALETTE.textDim }}>
                          by {project.createdBy}
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          ) : (
            <Box sx={{ textAlign: 'center', py: 8 }}>
              <Typography sx={{ color: THEME_PALETTE.textDim, mb: 2, fontFamily: 'Nunito, sans-serif' }}>
                No projects yet
              </Typography>
              <Button
                variant="contained"
                onClick={() => setCreateDialogOpen(true)}
                sx={{
                  backgroundColor: THEME_PALETTE.peach,
                  color: THEME_PALETTE.dark1,
                  fontFamily: 'Nunito, sans-serif',
                  fontWeight: 700,
                  borderRadius: '10px',
                }}
              >
                Create Your First Project
              </Button>
            </Box>
          )}
        </Box>
      </Box>

      {/* Create Project Dialog */}
      <Dialog
        open={createDialogOpen}
        onClose={() => setCreateDialogOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            backgroundColor: THEME_PALETTE.dark2,
            border: `1px solid ${THEME_PALETTE.border}`,
            borderRadius: '16px',
          }
        }}
      >
        <DialogTitle sx={{ color: THEME_PALETTE.text, fontFamily: 'Nunito, sans-serif', fontWeight: 700, borderBottom: `1px solid ${THEME_PALETTE.border}` }}>
          Create New Project
        </DialogTitle>
        <DialogContent sx={{ backgroundColor: THEME_PALETTE.dark2, pt: 3 }}>
          <TextField
            fullWidth
            label="Project Name"
            value={newProjectName}
            onChange={(e) => setNewProjectName(e.target.value)}
            sx={inputSx}
          />
          <TextField
            fullWidth
            label="Description"
            multiline
            rows={3}
            value={newProjectDesc}
            onChange={(e) => setNewProjectDesc(e.target.value)}
            sx={{ ...inputSx, mb: 0 }}
          />
        </DialogContent>
        <DialogActions sx={{ p: 2, borderTop: `1px solid ${THEME_PALETTE.border}` }}>
          <Button
            onClick={() => setCreateDialogOpen(false)}
            sx={{ color: THEME_PALETTE.textDim, fontFamily: 'Nunito, sans-serif' }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleCreateProject}
            variant="contained"
            disabled={!newProjectName.trim()}
            sx={{
              backgroundColor: THEME_PALETTE.peach,
              color: THEME_PALETTE.dark1,
              fontFamily: 'Nunito, sans-serif',
              fontWeight: 700,
              borderRadius: '10px',
              '&:hover': { backgroundColor: THEME_PALETTE.salmon },
            }}
          >
            Create Project
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};