import taskIcon from '../assets/icons/task.png';
import allTaskIcon from '../assets/icons/all-task.png';
import importantIcon from '../assets/icons/important-task.png';
import completedIcon from '../assets/icons/completed-task.png';
import addIcon from '../assets/icons/add.png';

import TaskListComponent from "../components/TaskListMenu";
import Category from "../components/Category";

import { useTaskContext } from "../context/TaskContext"
import "../css/SideBar.css"

import { useState } from 'react';


function SideBar ({onSelect, activeView}) {

    const {categories, AddTaskCategory, tasks, darkMode} = useTaskContext();

    const [addCategory, setAddCategory] = useState("");
    const [addingCategory, setAddingCategory] = useState(false);

    const today = new Date();

    const todayDate =
        today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");


    // CHANGED: fixed closest selector (.side)
    const handleCloseClick = (e) => {
        if (!e.target.closest(".side")) {
            setAddingCategory(false);
        }
    }


    return (

        // CHANGED: removed unnecessary fragment <>
        <div
        className={`side ${darkMode ? "dark" : ""}`}
        onClick={handleCloseClick}
        >

            {/* ===================== */}
            {/* TASK MENU */}
            {/* ===================== */}

            <div className="task-list-menu">

                <TaskListComponent
                    title="Today's Tasks"
                    icon={taskIcon}
                    count={tasks.filter(task => task.taskDate === todayDate).length}
                    onClick={() => onSelect("today")}
                    active={activeView === "today"}
                />

                <TaskListComponent
                    title="All Tasks"
                    icon={allTaskIcon}
                    count={tasks.length}
                    onClick={() => onSelect("all")}
                    active={activeView === "all"}
                />

                <TaskListComponent
                    title="Important Tasks"
                    icon={importantIcon}
                    count={tasks.filter(task => task.taskImportant).length}
                    onClick={() => onSelect("important")}
                    active={activeView === "important"}
                />

                <TaskListComponent
                    title="Completed Tasks"
                    icon={completedIcon}
                    count={tasks.filter(task => task.taskCompleted).length}
                    onClick={() => onSelect("completed")}
                    active={activeView === "completed"}
                />

            </div>


            <div className='line'></div>


            {/* ===================== */}
            {/* CATEGORY LIST */}
            {/* ===================== */}

            <div className="category-list-menu">

                {categories.map((category) => (

                    // CHANGED: key={index} → key={category}
                    <Category
                        category={category}
                        key={category}
                        count={
                            tasks.filter(
                                task => task.taskCategory === category
                            ).length
                        }
                    />

                ))}

            </div>


            {/* ===================== */}
            {/* ADD CATEGORY */}
            {/* ===================== */}

            <div className={`add-category ${darkMode ? "dark" : ""}`}>

                <button
                    className='add-button'
                    onClick={(e) => {
                        e.stopPropagation();
                        setAddingCategory(true);
                    }}
                >
                    <img src={addIcon} alt="Add Icon" width="32" height="32"/>
                </button>


                {!addingCategory ?

                    <span>Add Category</span>

                    :

                    <input
                        autoFocus
                        type="text"
                        value={addCategory}

                        onChange={(e) =>
                            setAddCategory(e.target.value)
                        }

                        // CHANGED: allow Enter key to add
                        onKeyDown={(e) => {
                            if (e.key === "Enter" && addCategory.trim() !== "") {
                                AddTaskCategory(addCategory);
                                setAddCategory("");
                                setAddingCategory(false);
                            }
                        }}
                    />
                }


                {addingCategory && addCategory.trim() !== "" && (

                    <button
                        onClick={() => {
                            AddTaskCategory(addCategory);
                            setAddCategory("");
                            setAddingCategory(false);
                        }}
                    >
                        Add
                    </button>

                )}

            </div>

        </div>

    )
}

export default SideBar;