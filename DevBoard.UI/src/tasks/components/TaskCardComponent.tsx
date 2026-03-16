// Task Card Component (business component with logic)
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Task } from '../../shared/defs/SharedTypes';
import { TaskCardViewComponent } from './TaskCardViewComponent';
import { deleteTaskRequest, moveTaskRequest, selectTasksLoading } from '../index';

interface TaskCardComponentProps {
  task: Task;
  onTaskClick: (task: Task) => void;
  canDelete?: boolean;
  canMove?: boolean;
}

export const TaskCardComponent: React.FC<TaskCardComponentProps> = ({
  task,
  onTaskClick,
  canDelete = false,
  canMove = false,
}) => {
  const dispatch = useDispatch();
  const isLoading = useSelector(selectTasksLoading);
  const [isDragging, setIsDragging] = useState(false);

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      dispatch(deleteTaskRequest(task.id));
    }
  };

  const handleMove = (newStatus: Task['status']) => {
    dispatch(moveTaskRequest(task.id, newStatus));
  };

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    if (canMove) {
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('taskId', task.id.toString());
      setIsDragging(true);
    }
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  return (
    <TaskCardViewComponent
      task={task}
      isDragging={isDragging}
      isLoading={isLoading}
      canDelete={canDelete}
      canMove={canMove}
      onTaskClick={onTaskClick}
      onDelete={handleDelete}
      onMove={handleMove}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    />
  );
};
