// Board Column View Component (pure display component)
import React from 'react';
import { Box, Paper, Typography } from '@mui/material';
import { Task, THEME_PALETTE } from '../../shared/defs/SharedTypes';
import { TaskCardComponent } from './TaskCardComponent';

interface BoardColumnViewComponentProps {
  status: Task['status'];
  tasks: Task[];
  onTaskClick: (task: Task) => void;
  canDelete?: boolean;
  canMove?: boolean;
  onDragOver: (e: React.DragEvent<HTMLDivElement>) => void;
  onDrop: (e: React.DragEvent<HTMLDivElement>) => void;
}

const getStatusColor = (status: Task['status']): string => {
  switch (status) {
    case 'New':
      return THEME_PALETTE.info;
    case 'Active':
      return THEME_PALETTE.warning;
    case 'Resolved':
      return THEME_PALETTE.success;
    case 'Testing':
      return THEME_PALETTE.peach;
    case 'Closed':
      return THEME_PALETTE.salmon;
    default:
      return THEME_PALETTE.textDim;
  }
};

export const BoardColumnViewComponent: React.FC<BoardColumnViewComponentProps> = ({
  status,
  tasks,
  onTaskClick,
  canDelete = false,
  canMove = false,
  onDragOver,
  onDrop,
}) => {
  return (
    <Paper
      onDragOver={onDragOver}
      onDrop={onDrop}
      sx={{
        backgroundColor: THEME_PALETTE.dark2,
        border: `1px solid ${THEME_PALETTE.border}`,
        borderRadius: 1,
        p: 2,
        minHeight: 600,
        flex: 1,
        minWidth: 300,
      }}
    >
      {/* Column Header */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          mb: 2,
          pb: 2,
          borderBottom: `2px solid ${getStatusColor(status)}`,
        }}
      >
        <Box
          sx={{
            width: 12,
            height: 12,
            borderRadius: '50%',
            backgroundColor: getStatusColor(status),
          }}
        />
        <Typography
          variant="subtitle1"
          sx={{
            color: THEME_PALETTE.text,
            fontWeight: 700,
          }}
        >
          {status}
        </Typography>
        <Box
          sx={{
            ml: 'auto',
            backgroundColor: THEME_PALETTE.border,
            color: THEME_PALETTE.text,
            px: 1.5,
            py: 0.5,
            borderRadius: 1,
            fontSize: '0.75rem',
            fontWeight: 600,
          }}
        >
          {tasks.length}
        </Box>
      </Box>

      {/* Tasks */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        {tasks.length > 0 ? (
          tasks.map((task) => (
            <TaskCardComponent
              key={task.id}
              task={task}
              onTaskClick={onTaskClick}
              canDelete={canDelete}
              canMove={canMove}
            />
          ))
        ) : (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: 200,
              color: THEME_PALETTE.textDim,
              fontStyle: 'italic',
            }}
          >
            <Typography variant="body2">No tasks in this column</Typography>
          </Box>
        )}
      </Box>
    </Paper>
  );
};
