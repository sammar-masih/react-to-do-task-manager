
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [task, setTask] = useState('')
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('myTasks')
    return savedTasks ? JSON.parse(savedTasks) : []
  })

  const [filter, setFilter] = useState('all')

  const [search, setSearch] = useState('')

  const [darkMode, setDarkMode] = useState(() => {
  return localStorage.getItem('darkMode') === 'true'
  })
  
  useEffect(() => {
  localStorage.setItem('myTasks', JSON.stringify(tasks))
  }, [tasks])

  useEffect(() => {
  localStorage.setItem('darkMode', darkMode)
  }, [darkMode])

  function addTask() {
    if (task.trim() === '') {
      alert('Please enter a task!')
      return
    }

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false
    }

    setTasks([...tasks, newTask])
    setTask('')
  }

  function toggleTask(id) {
    setTasks(
      tasks.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    )
  }

  function deleteTask(id) {
  const confirmDelete = window.confirm(
    'Are you sure you want to delete this task?'
  )

  if (confirmDelete) {
    setTasks(tasks.filter((item) => item.id !== id))
  }
}

  function clearCompletedTasks() {
  setTasks(tasks.filter((item) => !item.completed))
  }


  function editTask(id) {
    const currentTask = tasks.find((item) => item.id === id)

  const updatedText = prompt('Edit your task:', currentTask.text)

  if (updatedText === null || updatedText.trim() === '') {
    return
  }

  setTasks(
    tasks.map((item) =>
      item.id === id
        ? { ...item, text: updatedText.trim() }
        : item
    )
  )
  }


    const filteredTasks = tasks.filter((item) => {
      const matchesFilter =
        filter === 'pending'
          ? !item.completed
          : filter === 'completed'
          ? item.completed
          : true

      const matchesSearch = item.text
        .toLowerCase()
        .includes(search.toLowerCase())

      return matchesFilter && matchesSearch
  })

  const totalTasks = tasks.length

  const completedTasks = tasks.filter(
  (item) => item.completed).length

  const pendingTasks = totalTasks - completedTasks

  return (
    <div className={darkMode ? 'app dark-mode' : 'app'}>
      <header className="header">
        <h1>Task Manager</h1>
        <button
          className="theme-btn"
          onClick={() => setDarkMode(!darkMode)}
          >
          {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
        <p>Organize your day, achieve your goals.</p>
      </header>

      <main className="task-container">
        <div className="task-stats">
          <div className="stat-card">
            <h2>{totalTasks}</h2>
            <p>Total Tasks</p>
          </div>

          <div className="stat-card">
            <h2>{pendingTasks}</h2>
            <p>Pending</p>
          </div>

          <div className="stat-card">
            <h2>{completedTasks}</h2>
            <p>Completed</p>
          </div>
        </div>
        <div className="task-input">
          <input
            type="text"
            placeholder="Enter a new task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <button onClick={addTask}>Add Task</button>
        </div>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="task-filters">
          <button onClick={() => setFilter('all')}>
             All Tasks
          </button>

          <button onClick={() => setFilter('pending')}>
            Pending
          </button>

          <button onClick={() => setFilter('completed')}>
            Completed
          </button>
        </div>

        {completedTasks > 0 && (
          <button
            className="clear-btn"
            onClick={clearCompletedTasks}
            >
            Clear Completed Tasks
          </button>
          )
        }

        <div className="task-list">
          {tasks.length === 0 ? (
            <p className="empty-message">
              No tasks yet. Add your first task!
            </p>
          ) : (
            filteredTasks.map((item) => (
              <div className="task-item" key={item.id}>
                <span
                  className={item.completed ? 'completed' : ''}
                  onClick={() => toggleTask(item.id)}
                >
                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => toggleTask(item.id)}
                  />
                  {item.text}
                </span>

                
            <div className="task-actions">
              <button
                className="edit-btn"
                onClick={() => editTask(item.id)}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => deleteTask(item.id)}
              >
                Delete
              </button>
            </div>

              </div>
            ))
          )}
        </div>
      </main>
    </div>
  )
}

export default App
