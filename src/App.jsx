import './css/App.css';
import SideBar from './pages/SideBar';
import TaskView from './pages/TaskView';
import { TaskProvider, useTaskContext } from './context/TaskContext';
import { useState } from 'react';

function App() {
  const [activeView, setActiveView] = useState("all")

  return (
      // CHANGED: Removed unnecessary fragment <>
      <TaskProvider>
        <AppContent 
          activeView={activeView} 
          setActiveView={setActiveView}
        />
      </TaskProvider>
  )
}

function AppContent({activeView, setActiveView}) {
  const { darkMode } = useTaskContext();

  return (
      // SAME but cleaner formatting
      <div className={`app ${darkMode ? "dark" : ""}`}>

            <aside className="sidebar">
              <SideBar 
                onSelect={setActiveView} 
                activeView={activeView}
              />          
            </aside>

            {/* CHANGED: keep class name consistent with CSS */}
            <main className="main-content">
              <TaskView view={activeView}/>
            </main>

      </div>
  )
}

export default App;