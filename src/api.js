const BASE_URL = 'http://localhost:8000/api/v1'
const AUTHORIZATION = '123'

async function request(path, options = {}) {
    const response = await fetch(`${BASE_URL}/${path}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            Authorization: AUTHORIZATION,
            ...options.headers,
        },
    })

    if (!response.ok) {
        throw new Error(`Ошибка запроса: ${response.status} ${response.statusText}`)
    }

    if (response.status === 204) {
        return null
    }

    return response.json()
}

function adaptTaskToClient(task) {
    return {
        id: task.id,
        color: task.color,
        description: task.description,
        dueDate: task.due_date ? new Date(task.due_date) : null,
        isArchive: task.is_archived,
        isFavorite: task.is_favorite,
        repeating: task.repeating_days,
    }
}

function adaptTaskToServer(task) {
    return {
        color: task.color,
        description: task.description,
        due_date: task.dueDate ? task.dueDate.toISOString() : null,
        is_archived: task.isArchive,
        is_favorite: task.isFavorite,
        repeating_days: task.repeating,
    }
}

export async function getTasks() {
    const tasks = await request('tasks')
    return tasks.map(adaptTaskToClient)
}

export async function addTask(task) {
    const createdTask = await request('tasks', {
        method: 'POST',
        body: JSON.stringify(adaptTaskToServer(task)),
    })
    return adaptTaskToClient(createdTask)
}

export async function updateTask(task) {
    const updatedTask = await request(`tasks/${task.id}`, {
        method: 'PATCH',
        body: JSON.stringify(adaptTaskToServer(task)),
    })
    return adaptTaskToClient(updatedTask)
}

export async function deleteTask(id) {
    await request(`tasks/${id}`, {
        method: 'DELETE',
    })
}
