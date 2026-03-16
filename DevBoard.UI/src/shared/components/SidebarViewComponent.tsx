import React from 'react';
import { Box, Button, List, ListItem, ListItemIcon, ListItemText, Divider, Typography } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import FolderIcon from '@mui/icons-material/Folder';
import { Project, THEME_PALETTE } from '../defs/SharedTypes';

interface SidebarViewComponentProps {
  projects: Project[];
  currentProjectId?: number;
  onNavigateHome: () => void;
  onNavigateProject: (projectId: number) => void;
}

export const SidebarViewComponent: React.FC<SidebarViewComponentProps> = ({
  projects,
  currentProjectId,
  onNavigateHome,
  onNavigateProject,
}) => {
  return (
    <Box
      sx={{
        width: '100%',
        height: '100%',
        backgroundColor: THEME_PALETTE.dark2,
        borderRight: `1px solid ${THEME_PALETTE.border}`,
        display: 'flex',
        flexDirection: 'column',
        overflowY: 'auto',
      }}
    >
      {/* Dashboard button */}
      <Box sx={{ p: 2 }}>
        <Button
          fullWidth
          startIcon={<DashboardIcon />}
          onClick={onNavigateHome}
          sx={{
            color: THEME_PALETTE.text,
            justifyContent: 'flex-start',
            textTransform: 'none',
            fontSize: '0.95rem',
            fontFamily: 'Nunito, sans-serif',
            fontWeight: 600,
            borderRadius: '8px',
            px: 1.5,
            '&:hover': { backgroundColor: 'rgba(240,195,142,0.08)' },
          }}
        >
          Dashboard
        </Button>
      </Box>

      <Divider sx={{ borderColor: THEME_PALETTE.border }} />

      {/* Projects list */}
      <Box sx={{ px: 2, py: 1.5, flex: 1 }}>
        <Typography
          variant="caption"
          sx={{
            color: THEME_PALETTE.textDim,
            fontFamily: 'Nunito, sans-serif',
            fontWeight: 700,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            display: 'block',
            mb: 1,
          }}
        >
          Projects ({projects.length})
        </Typography>

        <List sx={{ p: 0 }}>
          {projects.map((project) => {
            const isSelected = currentProjectId === project.id;
            return (
              <ListItem
                key={project.id}
                disablePadding
                sx={{ mb: 0.5 }}
              >
                <Box
                  onClick={() => onNavigateProject(project.id)}
                  sx={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    px: 1.5,
                    py: 1,
                    borderRadius: '8px',
                    cursor: 'pointer',
                    backgroundColor: isSelected ? 'rgba(240,195,142,0.12)' : 'transparent',
                    borderLeft: isSelected ? `3px solid ${THEME_PALETTE.peach}` : '3px solid transparent',
                    transition: 'all 0.15s ease',
                    '&:hover': { backgroundColor: 'rgba(240,195,142,0.08)' },
                  }}
                >
                  <FolderIcon
                    fontSize="small"
                    sx={{ color: isSelected ? THEME_PALETTE.peach : THEME_PALETTE.textDim, flexShrink: 0 }}
                  />
                  <Typography
                    variant="body2"
                    sx={{
                      color: isSelected ? THEME_PALETTE.peach : THEME_PALETTE.text,
                      fontFamily: 'Nunito, sans-serif',
                      fontWeight: isSelected ? 700 : 400,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {project.name}
                  </Typography>
                </Box>
              </ListItem>
            );
          })}
        </List>

        {projects.length === 0 && (
          <Typography
            variant="body2"
            sx={{ color: THEME_PALETTE.textDim, textAlign: 'center', py: 2, fontFamily: 'Nunito, sans-serif' }}
          >
            No projects yet
          </Typography>
        )}
      </Box>
    </Box>
  );
};