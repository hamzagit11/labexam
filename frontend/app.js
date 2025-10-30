// API Base URL - automatically uses current host
const API_URL = '/api/tasks';

// DOM Elements
const taskForm = document.getElementById('taskForm');
const taskTitleInput = document.getElementById('taskTitle');
const taskDescriptionInput = document.getElementById('taskDescription');
const tasksContainer = document.getElementById('tasksContainer');
const loadingSpinner = document.getElementById('loadingSpinner');
const errorMessage = document.getElementById('errorMessage');
const errorText = document.getElementById('errorText');
const emptyState = document.getElementById('emptyState');
const taskCount = document.getElementById('taskCount');

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    fetchTasks();
    
    // Add form submit event listener
    taskForm.addEventListener('submit', handleAddTask);
});

// Fetch all tasks from API
async function fetchTasks() {
    try {
        showLoading();
        hideError();
        
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error('Failed to fetch tasks');
        }
        
        const result = await response.json();
        const tasks = result.data || [];
        
        hideLoading();
        displayTasks(tasks);
        updateTaskCount(tasks.length);
        
    } catch (error) {
        hideLoading();
        showError('Unable to load tasks. Please check your connection and try again.');
        console.error('Error fetching tasks:', error);
    }
}

// Display tasks in the UI
function displayTasks(tasks) {
    tasksContainer.innerHTML = '';
    
    if (tasks.length === 0) {
        emptyState.style.display = 'block';
        return;
    }
    
    emptyState.style.display = 'none';
    
    tasks.forEach(task => {
        const taskCard = createTaskCard(task);
        tasksContainer.appendChild(taskCard);
    });
}

// Create task card element
function createTaskCard(task) {
    const card = document.createElement('div');
    card.className = 'task-card';
    card.setAttribute('data-task-id', task._id);
    
    const date = new Date(task.createdAt).toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    card.innerHTML = `
        <div class="task-header">
            <h3 class="task-title">${escapeHtml(task.title)}</h3>
        </div>
        ${task.description ? `<p class="task-description">${escapeHtml(task.description)}</p>` : ''}
        <div class="task-footer">
            <span class="task-date">
                <i class="far fa-clock"></i> ${date}
            </span>
            <button class="btn btn-danger" onclick="deleteTask('${task._id}')">
                <i class="fas fa-trash"></i> Delete
            </button>
        </div>
    `;
    
    return card;
}

// Handle add task form submission
async function handleAddTask(event) {
    event.preventDefault();
    
    const title = taskTitleInput.value.trim();
    const description = taskDescriptionInput.value.trim();
    
    if (!title) {
        showError('Please enter a task title');
        return;
    }
    
    try {
        hideError();
        
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title, description })
        });
        
        if (!response.ok) {
            throw new Error('Failed to create task');
        }
        
        const result = await response.json();
        
        // Clear form
        taskForm.reset();
        
        // Refresh tasks list
        await fetchTasks();
        
        // Show success animation
        const newTaskCard = document.querySelector(`[data-task-id="${result.data._id}"]`);
        if (newTaskCard) {
            newTaskCard.classList.add('added');
            setTimeout(() => newTaskCard.classList.remove('added'), 500);
        }
        
    } catch (error) {
        showError('Unable to add task. Please try again.');
        console.error('Error adding task:', error);
    }
}

// Delete task
async function deleteTask(taskId) {
    if (!confirm('Are you sure you want to delete this task?')) {
        return;
    }
    
    try {
        hideError();
        
        const response = await fetch(`${API_URL}/${taskId}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            throw new Error('Failed to delete task');
        }
        
        // Remove task card with animation
        const taskCard = document.querySelector(`[data-task-id="${taskId}"]`);
        if (taskCard) {
            taskCard.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => {
                fetchTasks();
            }, 300);
        }
        
    } catch (error) {
        showError('Unable to delete task. Please try again.');
        console.error('Error deleting task:', error);
    }
}

// Update task count
function updateTaskCount(count) {
    taskCount.textContent = `${count} ${count === 1 ? 'task' : 'tasks'}`;
}

// Show loading spinner
function showLoading() {
    loadingSpinner.style.display = 'block';
    tasksContainer.style.display = 'none';
    emptyState.style.display = 'none';
}

// Hide loading spinner
function hideLoading() {
    loadingSpinner.style.display = 'none';
    tasksContainer.style.display = 'block';
}

// Show error message
function showError(message) {
    errorText.textContent = message;
    errorMessage.style.display = 'flex';
}

// Hide error message
function hideError() {
    errorMessage.style.display = 'none';
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Add slide out animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);
