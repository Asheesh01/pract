import { useState } from 'react';
import { Task } from '../types/Task';

interface TaskFormProps {
    onSave: (task: Task) => void;
}

function TaskForm({ onSave }: TaskFormProps) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;

        onSave({
            title,
            description,
            status: 'PENDING'
        });

        setTitle('');
        setDescription('');
    };

    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <h3>Add New Task</h3>
            <div className="form-group">
                <label>Title</label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Task title..."
                    required
                />
            </div>
            <div className="form-group">
                <label>Description</label>
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Task description..."
                    rows={4}
                />
            </div>
            <button type="submit" className="submit-btn">Create Task</button>
        </form>
    );
}

export default TaskForm;
