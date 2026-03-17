import { useTaskContext } from "../context/TaskContext";
import "../css/TaskListMenu.css"

function TaskListMenu({ title, count, icon, onClick, active }) {

    const { darkMode } = useTaskContext();

    return (

        /* CHANGED: removed unnecessary <> fragment */

        <div
            className={`task-list ${active ? "active" : ""} ${darkMode ? "dark" : ""}`}
            onClick={onClick}

            /* ADDED: accessibility improvements */
            role="button"
            tabIndex={0}

            /* ADDED: keyboard accessibility */
            onKeyDown={(e) => {
                if (e.key === "Enter") {
                    onClick();
                }
            }}
        >

            <div className="task-list-title">

                {/* CHANGED: better alt text */}
                <img src={icon} alt={`${title} icon`} width="24" height="24" />

                <p>{title}</p>

            </div>

            <div className="task-list-counter">

                {/* CHANGED: semantic element */}
                <span className="task-list-number">{count}</span>

            </div>

        </div>
    );
}

export default TaskListMenu;