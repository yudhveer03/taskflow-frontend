import { useState, useEffect, useCallback } from 'react';
import { taskService } from '../services/TaskService';

export const useBoard = (boardId) => {
    const [board, setBoard] = useState(null);
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [showModal, setShowModal] = useState(false);
    const [selectedTask, setSelectedTask] = useState(null);
    const [taskForm, setTaskForm] = useState({ title: '', description: '', priority: 'Medium', dueDate: '' });

    // Fetch Board Logic wrapper
    const fetchBoardDetails = useCallback(async () => {
        if (!boardId) return;
        try {
            setLoading(true);
            setError('');
            const boardData = await taskService.getBoard(boardId);
            setBoard(boardData);

            try {
                const taskData = await taskService.getTasks(boardId);
                setTasks(Array.isArray(taskData) ? taskData : []);
            } catch (taskErr) {
                setTasks([]);
            }
        } catch (err) {
            setError('Failed to load board data.');
        } finally {
            setLoading(false);
        }
    }, [boardId]);

    useEffect(() => {
        fetchBoardDetails();
    }, [fetchBoardDetails]);

    // Handle Task creation
    const handleCreateTask = async (e) => {
        e.preventDefault();
        if (!taskForm.title.trim()) return;

        try {
            const payload = { title: taskForm.title, description: taskForm.description, priority: taskForm.priority, board: boardId };
            if (taskForm.dueDate) payload.dueDate = taskForm.dueDate;

            await taskService.createTask(payload);
            alert('Task Created Successfully!');
            setShowModal(false);
            setTaskForm({ title: '', description: '', priority: 'Medium', dueDate: '' });
            fetchBoardDetails();
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to create task');
        }
    };

    // Handle Status Change
    const handleStatusChange = async (taskId, currentTask, newStatus) => {
        try {
            const payload = { title: currentTask.title, description: currentTask.description, board: boardId, priority: currentTask.priority, status: newStatus };
            await taskService.updateTask(taskId, payload);
            fetchBoardDetails();
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to move task.');
        }
    };

    // HTML5 Drag Drop logic mapping handler
    const handleDrop = async (e, targetStatus) => {
        e.preventDefault();
        const taskId = e.dataTransfer.getData("taskId");
        const taskObjectStr = e.dataTransfer.getData("taskObject");

        if (!taskId || !taskObjectStr) return;
        const draggedTask = JSON.parse(taskObjectStr);
        if (draggedTask.status === targetStatus) return;

        setTasks(prevTasks => prevTasks.map(t => t._id === taskId ? { ...t, status: targetStatus } : t));
        await handleStatusChange(taskId, draggedTask, targetStatus);
    };

    // Delete Single Task
    const handleDeleteTask = async (taskId) => {
        if (window.confirm("Are you sure you want to delete this task?")) {
            try {
                await taskService.deleteTask(taskId);
                fetchBoardDetails();
            } catch (err) {
                alert(err.response?.data?.message || 'Failed to delete task.');
            }
        }
    };

    // Bulk Mass Deletion Logic
    const handleClearColumn = async (columnKey) => {
        const columnTasks = getTasksByStatus(columnKey);
        if (columnTasks.length === 0) return;
        const columnNames = { 'todo': 'Todo', 'in-progress': 'In Progress', 'done': 'Done' };

        if (window.confirm(`Kya aap ${columnNames[columnKey]} column ke saare ${columnTasks.length} tasks ek saath delete karna chahte hain?`)) {
            try {
                setLoading(true);
                await Promise.all(columnTasks.map(task => taskService.deleteTask(task._id)));
                fetchBoardDetails();
            } catch (err) {
                alert('Tasks clear karne mein dikkat aayi.');
                fetchBoardDetails();
            } finally {
                setLoading(false);
            }
        }
    };

    const getTasksByStatus = useCallback((status) => {
        if (!Array.isArray(tasks)) return [];
        return tasks.filter(task => {
            const taskStatus = (task.status || 'todo').toLowerCase().trim();
            return taskStatus === status.toLowerCase().trim();
        });
    }, [tasks]);

    return {
        board,
        loading,
        error,
        showModal,
        setShowModal,
        selectedTask,
        setSelectedTask,
        taskForm,
        setTaskForm,
        handleCreateTask,
        handleStatusChange,
        handleDrop,
        handleDeleteTask,
        handleClearColumn,
        getTasksByStatus
    };
};