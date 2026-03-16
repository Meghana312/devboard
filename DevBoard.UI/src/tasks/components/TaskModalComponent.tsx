import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Task } from '../../shared/defs/SharedTypes';
import { TaskModalViewComponent } from './TaskModalViewComponent';
import { updateTaskRequest } from '../index';
import { commentsService } from '../../comments/CommentService';

interface TaskModalComponentProps {
  task: Task | null;
  isOpen: boolean;
  onClose: () => void;
  onTaskUpdated?: (updatedTask: Task) => void;
}

export const TaskModalComponent: React.FC<TaskModalComponentProps> = ({
  task,
  isOpen,
  onClose,
  onTaskUpdated,
}) => {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<Task>>(task || {});
  const [newComment, setNewComment] = useState('');
  const [localTask, setLocalTask] = useState<Task | null>(task);

  React.useEffect(() => {
  if (task) {
    setLocalTask(task);
    setFormData(task);
  }
}, [task?.id]);

  const handleInputChange = (field: keyof Task, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    if (localTask && formData) {
      dispatch(updateTaskRequest(localTask.id, formData));
      setIsEditing(false);
      onClose();
    }
  };

  const handleCancel = () => {
    setFormData(localTask || {});
    setIsEditing(false);
  };

  const handleAddComment = async () => {
    if (!newComment.trim() || !localTask) return;
    try {
      const comment = await commentsService.create({
        content: newComment.trim(),
        taskId: localTask.id,
      });
      const updatedTask = {
        ...localTask,
        comments: [...(localTask.comments || []), comment],
      };
      setLocalTask(updatedTask);
      onTaskUpdated?.(updatedTask);
      setNewComment('');
    } catch (err) {
      console.error('Failed to add comment', err);
    }
  };

  const handleDeleteComment = async (commentId: number) => {
    if (!localTask) return;
    try {
      await commentsService.delete(commentId);
      const updatedTask = {
        ...localTask,
        comments: localTask.comments.filter((c) => c.id !== commentId),
      };
      setLocalTask(updatedTask);
      onTaskUpdated?.(updatedTask);
    } catch (err) {
      console.error('Failed to delete comment', err);
    }
  };

  return (
    <TaskModalViewComponent
      task={localTask}
      isOpen={isOpen}
      isEditing={isEditing}
      formData={formData}
      newComment={newComment}
      onClose={onClose}
      onEdit={() => setIsEditing(true)}
      onCancel={handleCancel}
      onSave={handleSave}
      onInputChange={handleInputChange}
      onNewCommentChange={setNewComment}
      onAddComment={handleAddComment}
      onDeleteComment={handleDeleteComment}
    />
  );
};