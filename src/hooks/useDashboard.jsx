import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axio';

export const useDashboard = () => {
    const [boards, setBoards] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [newBoard, setNewBoard] = useState({ title: '', description: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    // 1. Fetch Boards array list
    const fetchBoards = useCallback(async () => {
        try {
            setLoading(true);
            setError('');
            const response = await API.get('/api/boards');
            setBoards(response.data.ownerBoards || response.data.boards || []);
        } catch (err) {
            console.error(err);
            setError('Failed to fetch boards. Please login again.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchBoards();
    }, [fetchBoards]);

    // 2. Submit/Create Board handling payload
    const handleCreateBoard = async (e) => {
        e.preventDefault();
        if (!newBoard.title.trim()) return;

        try {
            setError('');
            await API.post('/api/boards', newBoard);
            setNewBoard({ title: '', description: '' });
            setShowModal(false);
            fetchBoards();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create board');
        }
    };

    // 3. User Session Logout Handler
    const handleLogout = async () => {
        try {
            await API.post('/api/auth/logout');
            localStorage.removeItem('token'); // Secure token flush behavior
            navigate('/login');
        } catch (err) {
            console.error('Logout failed', err);
        }
    };

    return {
        boards,
        showModal,
        setShowModal,
        newBoard,
        setNewBoard,
        error,
        loading,
        navigate,
        handleCreateBoard,
        handleLogout
    };
};