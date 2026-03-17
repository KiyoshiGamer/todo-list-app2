import "../css/Category.css"
import taskCategoryIcon from "../assets/icons/task-category.png"
import { useTaskContext } from "../context/TaskContext";

function Category({ category, count }) {

    const { darkMode } = useTaskContext();

    return (

        /* CHANGED: removed unnecessary <> fragment */

        <div
            className={`category-list ${darkMode ? "dark" : ""}`}

            /* ADDED: accessibility so it behaves like a button */
            role="button"
            tabIndex={0}
        >

            <div className="category-list-title">

                {/* CHANGED: improved alt text */}
                <img
                    src={taskCategoryIcon}
                    width="24"
                    height="24"
                    alt={`${category} category`}
                />

                <span>{category}</span>

            </div>

            <div className="category-list-counter">

                {/* CHANGED: do not render counter when 0 */}
                {count > 0 && (
                    <span className="task-list-number">{count}</span>
                )}

            </div>

        </div>
    );
}

export default Category;