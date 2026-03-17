import '../css/TaskView.css'
import addIcon from '../assets/icons/add.png';
import Task from "../components/task"; // CHANGED: PascalCase file name
import AddTaskModal from "../components/AddTaskModal";

import { useState } from 'react';
import { useTaskContext } from '../context/TaskContext';

function TaskView({view}) {

    const [isModalOpen, setIsModalOpen] = useState(false);

    const { tasks, ClearTasks, ToggleDarkMode, darkMode } = useTaskContext();

    const today = new Date();

    const todayDate =
        today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");

    // CHANGED: reused today instead of creating new Date()
    const formattedDate = today.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });


    /* =========================
       TASK FILTERING
       ========================= */

    let filteredTasks;

    // CHANGED: cleaner filtering using switch
    switch(view) {

        case "today":
            filteredTasks =
                tasks.filter(task =>
                    task.taskDate === todayDate
                );
            break;

        case "important":
            filteredTasks =
                tasks.filter(task =>
                    task.taskImportant
                );
            break;

        case "completed":
            filteredTasks =
                tasks.filter(task =>
                    task.taskCompleted
                );
            break;

        case "all":
        default:
            filteredTasks = tasks;
    }


    return (

        <div className={`task-content ${darkMode ? "dark" : ""}`}>
        {/* CHANGED: removed unnecessary fragment */}

            {/* ========================= */}
            {/* HEADER */}
            {/* ========================= */}

            <div className="header-content">

                <div className="date-content">

                    <h1>
                        {view === "today"
                            ? "Today's Tasks"
                            : view
                            ? view.charAt(0).toUpperCase() +
                              view.slice(1) + " Tasks"
                            : ""
                        }
                    </h1>

                    <span>{formattedDate}</span>

                </div>


                <div className="toggle-btn">

                    <button
                        className='button'
                        onClick={ToggleDarkMode} // CHANGED: removed arrow function
                    >
                        T
                    </button>

                    <span>
                        {darkMode ? "Dark Mode" : "Light Mode"}
                        {/* CHANGED: dynamic label */}
                    </span>

                </div>

            </div>


            {/* ========================= */}
            {/* BODY */}
            {/* ========================= */}

            <div className="body-content">

                <div className="task-schedule">

                    <h3>Schedule</h3>

                    <button
                        className='clear-task-btn'
                        onClick={() => ClearTasks(view, todayDate)}
                    >
                        Clear Tasks
                        {/* CHANGED: plural wording */}
                    </button>

                </div>


                <div className="task-component">

                    {filteredTasks.map((task) => (

                        <Task
                            key={task.id}
                            taskId={task.id}
                            taskDescription={task.taskDescription}
                            taskDate={task.taskDate}
                            taskCategory={task.taskCategory}
                            taskImportant={task.taskImportant}
                            taskCompleted={task.taskCompleted}
                        />

                    ))}


                    {/* ========================= */}
                    {/* ADD TASK BUTTON */}
                    {/* ========================= */}

                    <div className="add-task-btn">

                        <button
                            className='add-button'
                            onClick={() => setIsModalOpen(true)}
                        >
                            <img
                                src={addIcon}
                                alt="Add Icon"
                                width="32"
                                height="32"
                            />
                        </button>

                        <p>Add New Task</p>

                    </div>

                </div>

            </div>


            {/* ========================= */}
            {/* MODAL */}
            {/* ========================= */}

            {isModalOpen &&
                <AddTaskModal
                    onClose={() => setIsModalOpen(false)}
                />
            }

        </div>

    );
}

export default TaskView;