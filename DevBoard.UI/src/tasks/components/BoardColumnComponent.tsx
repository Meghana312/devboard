// Board Column Component (business component)
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Task } from '../../shared/defs/SharedTypes';
import { BoardColumnViewComponent } from './BoardColumnViewComponent';
import { moveTaskRequest, selectTasksByProjectAndStatus } from '../index';

interface BoardColumnComponentProps {
  status: Task['status'];
  projectId: number;
  onTaskClick: (task: Task) => void;
  canDelete?: boolean;
  canMove?: boolean;
}

export const BoardColumnComponent: React.FC<BoardColumnComponentProps> = ({
  status,
  projectId,
  onTaskClick,
  canDelete = false,
  canMove = false,
}) => {
  const dispatch = useDispatch();
  const tasks = useSelector(selectTasksByProjectAndStatus(projectId, status));

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const taskId = parseInt(e.dataTransfer.getData('taskId'), 10);
    if (taskId) {
      dispatch(moveTaskRequest(taskId, status));
    }
  };

  return (
    <BoardColumnViewComponent
      status={status}
      tasks={tasks}
      onTaskClick={onTaskClick}
      canDelete={canDelete}
      canMove={canMove}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    />
  );
};
