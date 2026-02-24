import { Task } from '../types/Task';

interface TaskCardProps {
    task: Task;
    onStatusChange: (task: Task) => void;
    onDelete: (id: number) => void;
}

function TaskCard({ task, onStatusChange, onDelete }: TaskCardProps) {
    const statusColors = {
        PENDING: '#f39c12',
        IN_PROGRESS: '#3498db',
        COMPLETED: '#27ae60'
    };

    return (
        <div className="task-card">
            <div className="task-header">
                <h3>{task.title}</h3>
                <span
                    className="status-badge"
                    style={{ backgroundColor: statusColors[task.status] }}
                >
                    {task.status.replace('_', ' ')}
                </span>
            </div>
            <p>{task.description}</p>
            <div className="task-actions">
                <select
                    value={task.status}
                    onChange={(e) => onStatusChange({ ...task, status: e.target.value as any })}
                >
                    <option value="PENDING">Pending</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="COMPLETED">Completed</option>
                </select>
                <button
                    className="delete-btn"
                    onClick={() => onDelete(task.id!)}
                >
                    Delete
                </button>
            </div>
        </div>
    );
}

export default TaskCard;
