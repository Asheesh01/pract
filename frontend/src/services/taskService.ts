import axios from 'axios';
import { Task, TaskStatus } from '../types/Task';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/tasks';

export const taskService = {
    getAllTasks: async (): Promise<Task[]> => {
        const response = await axios.get(API_BASE_URL);
        return response.data;
    },

    getTaskById: async (id: number): Promise<Task> => {
        const response = await axios.get(`${API_BASE_URL}/${id}`);
        return response.data;
    },

    createTask: async (task: Task): Promise<Task> => {
        const response = await axios.post(API_BASE_URL, task);
        return response.data;
    },

    updateTask: async (id: number, task: Task): Promise<Task> => {
        const response = await axios.put(`${API_BASE_URL}/${id}`, task);
        return response.data;
    },

    deleteTask: async (id: number): Promise<void> => {
        await axios.delete(`${API_BASE_URL}/${id}`);
    },

    searchTasks: async (title: string): Promise<Task[]> => {
        const response = await axios.get(`${API_BASE_URL}/search`, { params: { title } });
        return response.data;
    },

    filterTasks: async (status: TaskStatus): Promise<Task[]> => {
        const response = await axios.get(`${API_BASE_URL}/filter`, { params: { status } });
        return response.data;
    }
};
