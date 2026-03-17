import { useContext, createContext, useState, useEffect } from "react";
import Task from "../components/task";

const TaskContext = createContext();

export const useTaskContext = () => useContext(TaskContext);

export const TaskProvider = ({children}) => {

    //We use useState as a function to read the tasks storage if there is data in the initial render
    //then displays them
    const [tasks, setTasks] = useState(() => {
        const savedTasks = localStorage.getItem("tasks"); //Get the tasks from local storage using this function
        return savedTasks !== null ? JSON.parse(savedTasks) : []; //Only parse the variable who holds the object/array
    });
    const [categories, setCategories] = useState(() => {
        const savedCategories = localStorage.getItem("categories");
        return savedCategories !== null ? JSON.parse(savedCategories) : [];//Only parse the variable
    });

    const [darkMode, setDarkMode] = useState(() => {
        const savedDarkMode = localStorage.getItem("darkMode");
        
        if(!savedDarkMode || savedDarkMode === "undefined"){
            return false;
        }
        
        return JSON.parse(savedDarkMode);
    });

    useEffect(() => {
        localStorage.setItem("darkMode", JSON.stringify(darkMode));
    }, [darkMode]);

    //Store the task in local storage
    //key and value pairs
    useEffect(() => {        //key           value
        localStorage.setItem("tasks", JSON.stringify(tasks))
    }, [tasks])

    //Read or Get the item from the local storage to display
    //It is string first so we need it to convert into array/objects
    useEffect(() => {
        localStorage.setItem("categories", JSON.stringify(categories))
    }, [categories])

    const AddNewTask = (task) => {
        setTasks(prevTasks => [...prevTasks, task]);
    }

    const ToggleDarkMode = () => {
        setDarkMode(prevMode => !prevMode)
    }

    const ClearTasks = (view, todayDate) => {
        let updatesTasks = tasks;

        if(view === "today"){
            updatesTasks = tasks.filter(task => task.taskDate && task.taskDate !== todayDate);
        }
        else if(view === "important"){
            updatesTasks = tasks.filter(task => !task.taskImportant);
        }
        else if(view === "completed"){
            updatesTasks = tasks.filter(task => !task.taskCompleted);
        }
        else if(view === "all"){
            updatesTasks = [];
        }

        setTasks(updatesTasks);
    }

    const CompletedTask = (taskId) => {
        setTasks(prevTasks => prevTasks.map(task => 
            task.id === taskId 
            ? {...task, taskCompleted: !task.taskCompleted} 
            : task

        ))
    }

    const handleOverlayClick = (e) => {
        if(e.target.target === "main"){
            onClose();
        }
    }

    const AddTaskCategory = (taskCategory) => {
        setCategories(prevTasksCategory => [...prevTasksCategory, taskCategory])
    }

    const value = {
        AddNewTask,
        AddTaskCategory,
        handleOverlayClick,
        CompletedTask,
        ClearTasks,
        ToggleDarkMode,
        darkMode,
        categories, //Import to AddTaskModal
        tasks
    }
    return (
        <TaskContext.Provider value={value}>
            {children}
        </TaskContext.Provider>
    );
}