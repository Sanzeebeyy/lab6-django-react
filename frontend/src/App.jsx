import { useState, useEffect } from 'react'
import TaskService from './services/TaskService'
import { Plus, Trash2, CheckCircle, Circle, Edit2, X } from 'lucide-react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState({ title: '', description: '' })
  const [editingTask, setEditingTask] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTasks()
  }, [])

  const fetchTasks = async () => {
    setLoading(true)
    try {
      const data = await TaskService.getTasks()
      setTasks(data)
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = async (e) => {
    e.preventDefault()
    if (!newTask.title.trim()) return
    await TaskService.createTask(newTask)
    setNewTask({ title: '', description: '' })
    fetchTasks()
  }

  const handleUpdate = async (e) => {
    e.preventDefault()
    if (!editingTask.title.trim()) return
    await TaskService.updateTask(editingTask.id, editingTask)
    setEditingTask(null)
    fetchTasks()
  }

  const handleDelete = async (id) => {
    await TaskService.deleteTask(id)
    fetchTasks()
  }

  const handleToggleComplete = async (task) => {
    await TaskService.toggleComplete(task)
    fetchTasks()
  }

  return (
    <div className="container">
      <header>
        <h1>Task Master</h1>
        <p>Lab 6: Django + React CRUD</p>
      </header>

      <main>
        <section className="form-section">
          <h2>{editingTask ? 'Edit Task' : 'Add New Task'}</h2>
          <form onSubmit={editingTask ? handleUpdate : handleCreate} className="task-form">
            <input
              type="text"
              placeholder="Task Title"
              value={editingTask ? editingTask.title : newTask.title}
              onChange={(e) => editingTask
                ? setEditingTask({ ...editingTask, title: e.target.value })
                : setNewTask({ ...newTask, title: e.target.value })
              }
              required
            />
            <textarea
              placeholder="Description (optional)"
              value={editingTask ? editingTask.description : newTask.description}
              onChange={(e) => editingTask
                ? setEditingTask({ ...editingTask, description: e.target.value })
                : setNewTask({ ...newTask, description: e.target.value })
              }
            />
            <div className="form-buttons">
              <button type="submit" className="btn-primary">
                {editingTask ? 'Update Task' : 'Add Task'}
                <Plus size={18} />
              </button>
              {editingTask && (
                <button type="button" className="btn-secondary" onClick={() => setEditingTask(null)}>
                  Cancel
                  <X size={18} />
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="list-section">
          <h2>Your Tasks</h2>
          {loading ? (
            <div className="loading">Loading tasks...</div>
          ) : tasks.length === 0 ? (
            <div className="empty">No tasks yet. Add one above!</div>
          ) : (
            <div className="task-list">
              {tasks.map(task => (
                <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                  <div className="task-content">
                    <div className="task-header">
                      <button
                        className="toggle-btn"
                        onClick={() => handleToggleComplete(task)}
                      >
                        {task.completed ? <CheckCircle className="icon-check" /> : <Circle />}
                      </button>
                      <h3>{task.title}</h3>
                    </div>
                    {task.description && <p className="task-desc">{task.description}</p>}
                  </div>
                  <div className="task-actions">
                    <button onClick={() => setEditingTask(task)} title="Edit">
                      <Edit2 size={18} />
                    </button>
                    <button onClick={() => handleDelete(task.id)} className="delete-btn" title="Delete">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default App
