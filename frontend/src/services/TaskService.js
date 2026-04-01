const API_URL = 'http://127.0.0.1:8000/api/tasks/';

const TaskService = {
    getTasks: async () => {
        const response = await fetch(API_URL);
        return await response.json();
    },

    createTask: async (task) => {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(task),
        });
        return await response.json();
    },

    updateTask: async (id, task) => {
        const response = await fetch(`${API_URL}${id}/`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(task),
        });
        return await response.json();
    },

    deleteTask: async (id) => {
        await fetch(`${API_URL}${id}/`, {
            method: 'DELETE',
        });
    },

    toggleComplete: async (task) => {
        const response = await fetch(`${API_URL}${task.id}/`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ completed: !task.completed }),
        });
        return await response.json();
    }
};

export default TaskService;
