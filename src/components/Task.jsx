import { useTaskContext } from "../context/TaskContext";
import "../css/Task.css";
import importantIcon from "../assets/icons/important.png";

function Task({ taskDescription, taskCategory, taskImportant, taskCompleted, taskId }) {
  const { CompletedTask } = useTaskContext();

  return (
    <div className="task-item">
      
      <div className="task-item-title">
        <input
          type="checkbox"
          checked={taskCompleted}
          onChange={() => CompletedTask(taskId, taskCompleted)}
        />

        <div className="task-item-description">
          <p className="task-description">{taskDescription}</p>
          <p className="task-category">{taskCategory}</p>
        </div>
      </div>

      <div className="task-item-btn">
        <button className="important-btn">
          {taskImportant && (
            <img
              src={importantIcon}
              alt="Important icon"
              width="24"
              height="24"
            />
          )}
        </button>
      </div>

    </div>
  );
}

export default Task;