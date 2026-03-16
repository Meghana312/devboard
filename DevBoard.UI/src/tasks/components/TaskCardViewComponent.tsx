// Task Card View Component (pure display component)
import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Avatar,
  IconButton,
  Menu,
  MenuItem,
} from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { Task, THEME_PALETTE } from '../../shared/defs/SharedTypes';
import { truncateText, getInitials } from '../../shared/utils';

interface TaskCardViewComponentProps {
  task: Task;
  isDragging: boolean;
  isLoading: boolean;
  canDelete?: boolean;
  canMove?: boolean;
  onTaskClick: (task: Task) => void;
  onDelete: () => void;
  onMove: (status: Task['status']) => void;
  onDragStart: (e: React.DragEvent<HTMLDivElement>) => void;
  onDragEnd: () => void;
}

const STATUSES: Task['status'][] = ['New', 'Active', 'Resolved', 'Testing', 'Closed'];

const getPriorityColor = (priority: string): string => {
  switch (priority) {
    case 'Critical':
      return THEME_PALETTE.error;
    case 'High':
      return THEME_PALETTE.warning;
    case 'Medium':
      return THEME_PALETTE.info;
    default:
      return THEME_PALETTE.success;
  }
};

export const TaskCardViewComponent: React.FC<TaskCardViewComponentProps> = ({
  task,
  isDragging,
  isLoading,
  canDelete,
  canMove,
  onTaskClick,
  onDelete,
  onMove,
  onDragStart,
  onDragEnd,
}) => {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleMove = (newStatus: Task['status']) => {
    onMove(newStatus);
    handleMenuClose();
  };

  return (
    <Card
      draggable={canMove}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onClick={() => onTaskClick(task)}
      sx={{
        mb: 1.5,
        cursor: canMove ? 'grab' : 'pointer',
        backgroundColor: THEME_PALETTE.dark1,
        border: `1px solid ${THEME_PALETTE.border}`,
        '&:hover': {
          borderColor: THEME_PALETTE.lavender,
          boxShadow: `0 6px 16px rgba(177, 156, 217, 0.3)`,
          transform: 'translateY(-2px)',
        },
        opacity: isDragging ? 0.5 : 1,
        transition: 'all 0.2s ease-in-out',
      }}
    >
      <CardContent sx={{ pb: 1 }}>
        {/* Task Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 1 }}>
          <Typography
            variant="subtitle2"
            sx={{
              color: THEME_PALETTE.text,
              fontWeight: 600,
              flex: 1,
            }}
          >
            {truncateText(task.title, 50)}
          </Typography>
          {(canDelete || canMove) && (
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                handleMenuOpen(e);
              }}
              disabled={isLoading}
            >
              <MoreVertIcon sx={{ fontSize: '1.2rem' }} />
            </IconButton>
          )}
        </Box>

        {/* Task Description */}
        {task.description && (
          <Typography variant="caption" sx={{ color: THEME_PALETTE.textDim, display: 'block', mb: 1 }}>
            {truncateText(task.description, 60)}
          </Typography>
        )}

        {/* Task Meta */}
        <Box sx={{ display: 'flex', gap: 1, mb: 1, alignItems: 'center', flexWrap: 'wrap' }}>
          <Chip
            label={task.priority}
            size="small"
            sx={{
              backgroundColor: getPriorityColor(task.priority),
              color: 'white',
              fontWeight: 600,
              height: 24,
            }}
          />
          <Chip
            label={task.status}
            size="small"
            variant="outlined"
            sx={{ color: THEME_PALETTE.lavender, borderColor: THEME_PALETTE.lavender }}
          />
        </Box>

        {/* Assignee */}
        {task.assignedTo && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Avatar sx={{ width: 24, height: 24, fontSize: '0.75rem', bgcolor: THEME_PALETTE.peach, color: THEME_PALETTE.dark1 }}>
              {getInitials(`User ${task.assignedTo}`)}
            </Avatar>
            <Typography variant="caption" sx={{ color: THEME_PALETTE.textDim }}>
              Assigned
            </Typography>
          </Box>
        )}
      </CardContent>

      {/* Menu */}
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
        {canMove &&
          STATUSES.map((status) => (
            <MenuItem
              key={status}
              onClick={() => handleMove(status)}
              disabled={status === task.status}
            >
              Move to {status}
            </MenuItem>
          ))}
        {canDelete && <MenuItem onClick={onDelete} sx={{ color: THEME_PALETTE.error }}>Delete</MenuItem>}
      </Menu>
    </Card>
  );
};
