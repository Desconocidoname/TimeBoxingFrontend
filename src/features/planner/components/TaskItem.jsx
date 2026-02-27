import './TaskItem.css';

export const TaskItem = ({ task, onDelete }) => {
  return (
    <div className="task-item" draggable="true">
      <span className="task-text">{task.text}</span>
      
      {onDelete && (
        <button 
          className="btn-delete-task" 
          onClick={() => onDelete(task.id)}
          title="Eliminar tarea"
        >
          ✕
        </button>
      )}
    </div>
  );
};