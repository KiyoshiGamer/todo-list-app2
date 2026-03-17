import { useState } from "react";
import "../css/AddTaskModal.css";
import { useTaskContext } from "../context/TaskContext";

function AddTaskModal({ onClose }) {
  const { AddNewTask, categories } = useTaskContext();

  const [taskDescription, setTaskDescription] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [taskCategory, setTaskCategory] = useState("");
  const [taskImportant, setTaskImportant] = useState(false);

  const AddTask = () => {
    if (!taskDescription || !taskDate || !taskCategory) {
      alert("Please fill all the fields");
      return;
    }

    const task = {
      id: Date.now(),
      taskDescription,
      taskDate,
      taskCategory,
      taskImportant,
      taskCompleted: false
    };

    AddNewTask(task);
  };

  const handleOverlayClick = (e) => {
    if (e.target.className === "modal-overlay") {
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-content">

        <div className="modal-content-title">
          <h2>Add Task</h2>
        </div>

        <div className="form-group">
          <label>Task Description</label>
          <input
            type="text"
            value={taskDescription}
            onChange={(e) => setTaskDescription(e.target.value)}
            placeholder="Enter your task here"
          />
        </div>

        <div className="form-group">
          <label>Task Date</label>
          <input
            type="date"
            value={taskDate}
            onChange={(e) => setTaskDate(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Category</label>
          <select
            value={taskCategory}
            onChange={(e) => setTaskCategory(e.target.value)}
          >
            <option value="">Select Category</option>
            {categories.map((category, index) => (
              <option key={index} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group checkbox">
          <label>
            <input
              type="checkbox"
              checked={taskImportant}
              onChange={(e) => setTaskImportant(e.target.checked)}
            />
            Important
          </label>
        </div>

        <div className="modal-buttons">
          <button className="button cancel" onClick={onClose}>
            Cancel
          </button>

          <button
            className="button add"
            onClick={(e) => {
              e.preventDefault();
              AddTask();
              onClose();
            }}
          >
            Add Task
          </button>
        </div>

      </div>
    </div>
  );
}

export default AddTaskModal;