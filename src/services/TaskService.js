import API from '../api/axio';

export const taskService = {
    getBoard: async (boardId) => {
        const res = await API.get(`/api/boards/${boardId}`);
        return res.data.boardData || res.data;
    },

    getTasks: async (boardId) => {
        const res = await API.get(`/api/task/board/${boardId}`);
        return res.data.taskOfBoard || res.data.tasks || res.data || [];
    },

    createTask: async (payload) => {
        const res = await API.post('/api/task', payload);
        return res.data;
    },

    updateTask: async (taskId, payload) => {
        const res = await API.put(`/api/task/${taskId}`, payload);
        return res.data;
    },

    deleteTask: async (taskId) => {
        const res = await API.delete(`/api/task/${taskId}`);
        return res.data;
    }
};