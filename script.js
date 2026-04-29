  // ============================================
        // TASK 4 & 5 & 6: JAVASCRIPT FUNCTIONALITY
        // ============================================

        // Get references to HTML elements
        const taskInput = document.getElementById('taskInput');
        const taskList = document.getElementById('taskList');
        const emptyState = document.getElementById('emptyState');
        
        // Statistics elements
        const totalTasksEl = document.getElementById('totalTasks');
        const completedTasksEl = document.getElementById('completedTasks');
        const pendingTasksEl = document.getElementById('pendingTasks');

        // Array to store all tasks
        let tasks = [];

        // Allow adding task by pressing Enter key
        taskInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                addTask();
            }
        });

        // ============================================
        // FUNCTION: Add New Task
        // ============================================
        function addTask() {
            // Get the input value and remove extra spaces
            const taskText = taskInput.value.trim();

            // Prevent empty tasks
            if (taskText === '') {
                alert('⚠️ Please enter a task before adding!');
                taskInput.focus();
                return;
            }

            // Create task object
            const task = {
                id: Date.now(), // Unique ID using timestamp
                text: taskText,
                completed: false
            };

            // Add to tasks array
            tasks.push(task);

            // Clear input field
            taskInput.value = '';
            taskInput.focus();

            // Update the display
            renderTasks();
        }

        // ============================================
        // FUNCTION: Render/Display Tasks
        // ============================================
        function renderTasks() {
            // Clear current list
            taskList.innerHTML = '';

            // Show/hide empty state
            if (tasks.length === 0) {
                emptyState.style.display = 'block';
            } else {
                emptyState.style.display = 'none';
            }

            // Update statistics
            updateStats();

            // Create HTML for each task
            tasks.forEach(task => {
                const li = document.createElement('li');
                li.className = `task-item ${task.completed ? 'completed' : ''}`;
                li.innerHTML = `
                    <input 
                        type="checkbox" 
                        class="task-checkbox" 
                        ${task.completed ? 'checked' : ''} 
                        onchange="toggleComplete(${task.id})"
                        title="Mark as ${task.completed ? 'incomplete' : 'complete'}"
                    >
                    <span class="task-text">${escapeHtml(task.text)}</span>
                    <div class="task-actions">
                        <button class="btn edit-btn" onclick="editTask(${task.id})">✏️ Edit</button>
                        <button class="btn delete-btn" onclick="deleteTask(${task.id})">🗑️ Delete</button>
                    </div>
                `;
                taskList.appendChild(li);
            });
        }

        // ============================================
        // FUNCTION: Toggle Task Completion (Bonus)
        // ============================================
        function toggleComplete(id) {
            // Find the task
            const task = tasks.find(t => t.id === id);
            
            if (task) {
                // Toggle completed status
                task.completed = !task.completed;
                
                // Re-render to show changes
                renderTasks();
            }
        }

        // ============================================
        // FUNCTION: Edit Task
        // ============================================
        function editTask(id) {
            // Find the task
            const task = tasks.find(t => t.id === id);
            
            if (!task) return;

            // Find the list item
            const li = event.target.closest('.task-item');
            
            // Replace content with edit form
            li.innerHTML = `
                <input 
                    type="text" 
                    class="edit-input" 
                    value="${escapeHtml(task.text)}" 
                    id="edit-${id}"
                >
                <div class="task-actions">
                    <button class="btn save-btn" onclick="saveTask(${id})">💾 Save</button>
                    <button class="btn delete-btn" onclick="renderTasks()">❌ Cancel</button>
                </div>
            `;

            // Focus on input and select all text
            const input = document.getElementById(`edit-${id}`);
            input.focus();
            input.select();

            // Allow saving with Enter key
            input.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    saveTask(id);
                }
            });
        }

        // ============================================
        // FUNCTION: Save Edited Task
        // ============================================
        function saveTask(id) {
            const input = document.getElementById(`edit-${id}`);
            const newText = input.value.trim();

            // Prevent empty tasks
            if (newText === '') {
                alert('⚠️ Task cannot be empty!');
                return;
            }

            // Update task
            const task = tasks.find(t => t.id === id);
            if (task) {
                task.text = newText;
            }

            // Re-render
            renderTasks();
        }

        // ============================================
        // FUNCTION: Delete Task
        // ============================================
        function deleteTask(id) {
            // Confirm before deleting
            if (confirm('🗑️ Are you sure you want to delete this task?')) {
                // Remove task from array
                tasks = tasks.filter(t => t.id !== id);
                
                // Re-render
                renderTasks();
            }
        }

        // ============================================
        // FUNCTION: Update Statistics (Bonus)
        // ============================================
        function updateStats() {
            const total = tasks.length;
            const completed = tasks.filter(t => t.completed).length;
            const pending = total - completed;

            totalTasksEl.textContent = total;
            completedTasksEl.textContent = completed;
            pendingTasksEl.textContent = pending;
        }

        // ============================================
        // HELPER: Escape HTML to prevent XSS
        // ============================================
        function escapeHtml(text) {
            const div = document.createElement('div');
            div.textContent = text;
            return div.innerHTML;
        }

        // Initial render
        renderTasks();
