import { useState, useEffect } from 'react';
import { Task, TaskStatus } from './types/Task';
import { taskService } from './services/taskService';
import TaskCard from './components/TaskCard';
import TaskForm from './components/TaskForm';

function App() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState<TaskStatus | 'ALL'>('ALL');

    useEffect(() => {
        loadTasks();
    }, [filter]);

    const loadTasks = async () => {
        let data;
        if (filter === 'ALL') {
            data = await taskService.getAllTasks();
        } else {
            data = await taskService.filterTasks(filter);
        }
        setTasks(data);
    };

    const handleSearch = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const term = e.target.value;
        setSearch(term);
        if (term.trim()) {
            const data = await taskService.searchTasks(term);
            setTasks(data);
        } else {
            loadTasks();
        }
    };

    const handleCreateTask = async (task: Task) => {
        await taskService.createTask(task);
        loadTasks();
    };

    const handleStatusChange = async (updatedTask: Task) => {
        await taskService.updateTask(updatedTask.id!, updatedTask);
        loadTasks();
    };

    const handleDelete = async (id: number) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            await taskService.deleteTask(id);
            loadTasks();
        }
    };

    return (
        <div className="container">
            <header className="header">
                <h1 className="title">Issue Tracker</h1>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <select
                        className="search-bar"
                        style={{ width: 'auto', marginBottom: 0 }}
                        value={filter}
                        onChange={(e) => setFilter(e.target.value as any)}
                    >
                        <option value="ALL">All Status</option>
                        <option value="PENDING">Pending</option>
                        <option value="IN_PROGRESS">In Progress</option>
                        <option value="COMPLETED">Completed</option>
                    </select>
                </div>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 300px', gap: '2rem' }}>
                <div>
                    <input
                        type="text"
                        placeholder="Search tasks..."
                        className="search-bar"
                        value={search}
                        onChange={handleSearch}
                    />

                    <div className="task-grid">
                        {tasks.map(task => (
                            <TaskCard
                                key={task.id}
                                task={task}
                                onStatusChange={handleStatusChange}
                                onDelete={handleDelete}
                            />
                        ))}
                    </div>
                    {tasks.length === 0 && (
                        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
                            No tasks found. Add your first task!
                        </div>
                    )}
                </div>

                <aside>
                    <TaskForm onSave={handleCreateTask} />
                </aside>
            </div>
        </div>
    );
}

export default App;
