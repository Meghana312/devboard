import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  Button,
  Box,
  Typography,
  Chip,
  Divider,
  Avatar,
  IconButton,
} from '@mui/material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import SendIcon from '@mui/icons-material/Send';
import { Task, Comment, THEME_PALETTE } from '../../shared/defs/SharedTypes';
import { formatDate, getRelativeTime, getInitials } from '../../shared/utils';

interface TaskModalViewComponentProps {
  task: Task | null;
  isOpen: boolean;
  isEditing: boolean;
  formData: Partial<Task>;
  newComment: string;
  onClose: () => void;
  onEdit: () => void;
  onCancel: () => void;
  onSave: () => void;
  onInputChange: (field: keyof Task, value: any) => void;
  onNewCommentChange: (value: string) => void;
  onAddComment: () => void;
  onDeleteComment: (commentId: number) => void;
}

const STATUSES: Task['status'][] = ['New', 'Active', 'Resolved', 'Testing', 'Closed'];
const PRIORITIES: Task['priority'][] = ['Low', 'Medium', 'High', 'Critical'];

const STATUS_COLORS: Record<string, string> = {
  New: THEME_PALETTE.peach,
  Active: THEME_PALETTE.salmon,
  Resolved: '#4ade80',
  Testing: '#60a5fa',
  Closed: THEME_PALETTE.textDim,
};

const PRIORITY_COLORS: Record<string, string> = {
  Low: THEME_PALETTE.textDim,
  Medium: THEME_PALETTE.peach,
  High: THEME_PALETTE.salmon,
  Critical: '#ff6b6b',
};

export const TaskModalViewComponent: React.FC<TaskModalViewComponentProps> = ({
  task,
  isOpen,
  isEditing,
  formData,
  newComment,
  onClose,
  onEdit,
  onCancel,
  onSave,
  onInputChange,
  onNewCommentChange,
  onAddComment,
  onDeleteComment,
}) => {
  if (!task) return null;

  const inputSx = {
    '& .MuiOutlinedInput-notchedOutline': { borderColor: THEME_PALETTE.border },
    '& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline': { borderColor: THEME_PALETTE.peach },
    input: { color: THEME_PALETTE.text },
    textarea: { color: THEME_PALETTE.text },
    label: { color: THEME_PALETTE.textDim },
  };

  const selectSx = {
    backgroundColor: THEME_PALETTE.dark2,
    color: THEME_PALETTE.text,
    '& .MuiOutlinedInput-notchedOutline': { borderColor: THEME_PALETTE.border },
  };

  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          backgroundColor: THEME_PALETTE.dark1,
          border: `1px solid ${THEME_PALETTE.border}`,
          borderRadius: '16px',
        }
      }}
    >
      <DialogTitle sx={{
        backgroundColor: THEME_PALETTE.dark2,
        color: THEME_PALETTE.text,
        fontFamily: 'Nunito, sans-serif',
        fontWeight: 700,
        borderBottom: `1px solid ${THEME_PALETTE.border}`,
      }}>
        {isEditing ? 'Edit Task' : task.title}
      </DialogTitle>

      <DialogContent sx={{ backgroundColor: THEME_PALETTE.dark1, pt: 3, pb: 1 }}>
        {isEditing ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField fullWidth label="Title" value={formData.title || ''} onChange={(e) => onInputChange('title', e.target.value)} sx={inputSx} />
            <TextField fullWidth label="Description" multiline rows={3} value={formData.description || ''} onChange={(e) => onInputChange('description', e.target.value)} sx={inputSx} />
            <Box sx={{ display: 'flex', gap: 2 }}>
              <Select fullWidth value={formData.status || task.status} onChange={(e) => onInputChange('status', e.target.value)} sx={selectSx}>
                {STATUSES.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
              </Select>
              <Select fullWidth value={formData.priority || task.priority} onChange={(e) => onInputChange('priority', e.target.value)} sx={selectSx}>
                {PRIORITIES.map((p) => <MenuItem key={p} value={p}>{p}</MenuItem>)}
              </Select>
            </Box>
          </Box>
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>

            {/* Description */}
            <Box>
              <Typography variant="caption" sx={{ color: THEME_PALETTE.textDim, textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>
                Description
              </Typography>
              <Typography sx={{ color: THEME_PALETTE.text, mt: 0.5, lineHeight: 1.6 }}>
                {task.description || 'No description provided'}
              </Typography>
            </Box>

            {/* Status + Priority + Meta */}
            <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
              <Chip
                label={task.status}
                size="small"
                sx={{ backgroundColor: `${STATUS_COLORS[task.status]}22`, color: STATUS_COLORS[task.status], fontWeight: 700, borderRadius: '6px' }}
              />
              <Chip
                label={task.priority}
                size="small"
                sx={{ backgroundColor: `${PRIORITY_COLORS[task.priority]}22`, color: PRIORITY_COLORS[task.priority], fontWeight: 700, borderRadius: '6px' }}
              />
            </Box>

            {/* Details grid */}
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
              <Box>
                <Typography variant="caption" sx={{ color: THEME_PALETTE.textDim, textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>
                  Created by
                </Typography>
                <Typography variant="body2" sx={{ color: THEME_PALETTE.text, mt: 0.5 }}>
                  {task.createdBy}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" sx={{ color: THEME_PALETTE.textDim, textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>
                  Assigned to
                </Typography>
                <Typography variant="body2" sx={{ color: THEME_PALETTE.text, mt: 0.5 }}>
                  {task.assignedTo || 'Unassigned'}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" sx={{ color: THEME_PALETTE.textDim, textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>
                  Created
                </Typography>
                <Typography variant="body2" sx={{ color: THEME_PALETTE.text, mt: 0.5 }}>
                  {formatDate(task.createdAt)}
                </Typography>
              </Box>
              <Box>
                <Typography variant="caption" sx={{ color: THEME_PALETTE.textDim, textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>
                  Last updated
                </Typography>
                <Typography variant="body2" sx={{ color: THEME_PALETTE.text, mt: 0.5 }}>
                  {getRelativeTime(task.updatedAt)}
                </Typography>
              </Box>
            </Box>

            {/* Comments Section */}
            <Divider sx={{ borderColor: THEME_PALETTE.border, my: 1 }} />

            <Box>
              <Typography variant="caption" sx={{ color: THEME_PALETTE.textDim, textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>
                Comments ({task.comments?.length || 0})
              </Typography>

              {/* Comment list */}
              <Box sx={{ mt: 1.5, display: 'flex', flexDirection: 'column', gap: 1.5, maxHeight: 200, overflowY: 'auto' }}>
                {task.comments?.length === 0 && (
                  <Typography variant="body2" sx={{ color: THEME_PALETTE.textDim, fontStyle: 'italic' }}>
                    No comments yet
                  </Typography>
                )}
                {task.comments?.map((comment: Comment) => (
                  <Box
                    key={comment.id}
                    sx={{
                      display: 'flex',
                      gap: 1.5,
                      background: THEME_PALETTE.dark2,
                      borderRadius: '10px',
                      p: 1.5,
                      border: `1px solid ${THEME_PALETTE.border}`,
                    }}
                  >
                    <Avatar
                      sx={{
                        width: 32,
                        height: 32,
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        background: `linear-gradient(135deg, ${THEME_PALETTE.peach}, ${THEME_PALETTE.salmon})`,
                        color: THEME_PALETTE.dark1,
                        flexShrink: 0,
                      }}
                    >
                      {getInitials(comment.createdBy)}
                    </Avatar>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                        <Typography variant="caption" sx={{ color: THEME_PALETTE.peach, fontWeight: 700 }}>
                          {comment.createdBy}
                        </Typography>
                        <Typography variant="caption" sx={{ color: THEME_PALETTE.textDim }}>
                          {getRelativeTime(comment.createdAt)}
                        </Typography>
                      </Box>
                      <Typography variant="body2" sx={{ color: THEME_PALETTE.text, lineHeight: 1.5 }}>
                        {comment.content}
                      </Typography>
                    </Box>
                    <IconButton
                      size="small"
                      onClick={() => onDeleteComment(comment.id)}
                      sx={{ color: THEME_PALETTE.textDim, alignSelf: 'flex-start', '&:hover': { color: '#ff6b6b' } }}
                    >
                      <DeleteOutlineIcon fontSize="small" />
                    </IconButton>
                  </Box>
                ))}
              </Box>

              {/* Add comment */}
              <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Add a comment..."
                  value={newComment}
                  onChange={(e) => onNewCommentChange(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); onAddComment(); } }}
                  sx={{
                    ...inputSx,
                    '& .MuiInputBase-input::placeholder': { color: THEME_PALETTE.textDim },
                  }}
                />
                <IconButton
                  onClick={onAddComment}
                  disabled={!newComment.trim()}
                  sx={{
                    backgroundColor: THEME_PALETTE.peach,
                    color: THEME_PALETTE.dark1,
                    borderRadius: '10px',
                    '&:hover': { backgroundColor: THEME_PALETTE.salmon },
                    '&:disabled': { backgroundColor: THEME_PALETTE.border },
                  }}
                >
                  <SendIcon fontSize="small" />
                </IconButton>
              </Box>
            </Box>
          </Box>
        )}
      </DialogContent>

      <DialogActions sx={{ backgroundColor: THEME_PALETTE.dark2, gap: 1, p: 2, borderTop: `1px solid ${THEME_PALETTE.border}` }}>
        {isEditing ? (
          <>
            <Button onClick={onCancel} sx={{ color: THEME_PALETTE.textDim, fontFamily: 'Nunito, sans-serif' }}>Cancel</Button>
            <Button onClick={onSave} variant="contained" color="primary" sx={{ fontFamily: 'Nunito, sans-serif', fontWeight: 700 }}>Save</Button>
          </>
        ) : (
          <>
            <Button onClick={onClose} sx={{ color: THEME_PALETTE.textDim, fontFamily: 'Nunito, sans-serif' }}>Close</Button>
            <Button onClick={onEdit} variant="contained" color="primary" sx={{ fontFamily: 'Nunito, sans-serif', fontWeight: 700 }}>Edit</Button>
          </>
        )}
      </DialogActions>
    </Dialog>
  );
};