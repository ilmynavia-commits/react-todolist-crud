import React from 'react';
import { ListGroup, Button, Badge } from 'react-bootstrap';

function TaskList({ tasks, deleteTask, showEditForm }) {
  const getPriorityVariant = (priority) => {
    switch (priority) {
      case 'High': return 'danger';
      case 'Medium': return 'warning';
      case 'Low': return 'success';
      default: return 'secondary';
    }
  };

  return (
    <ListGroup className="mt-4">
      {tasks.map(task => (
        <ListGroup.Item
          key={task.id}
          className="d-flex justify-content-between align-items-center"
        >
          <div>
            <span>{task.title}</span>
            <Badge
              bg={getPriorityVariant(task.priority)}
              className="ms-2"
            >
              {task.priority}
            </Badge>
          </div>
          <div>
            <Button
              variant="outline-primary"
              size="sm"
              className="me-2"
              onClick={() => showEditForm(task)}
            >
              Edit
            </Button>
            <Button
              variant="outline-danger"
              size="sm"
              onClick={() => deleteTask(task.id)}
            >
              Delete
            </Button>
          </div>
        </ListGroup.Item>
      ))}
    </ListGroup>
  );
}

export default TaskList;