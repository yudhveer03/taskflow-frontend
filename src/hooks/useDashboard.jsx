import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axio";

export const useDashboard = () => {
    const [boards, setBoards] = useState([]);
    const [user, setUser] = useState(null);

    const [showModal, setShowModal] = useState(false);

    const [newBoard, setNewBoard] = useState({
        title: "",
        description: "",
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();


    // 1. GET LOGGED-IN USER
    const getCurrentUser = useCallback(async () => {
        try {
            const response = await API.get("/api/auth/me");

            setUser(response.data.user);

            console.log("Logged-in user:", response.data.user);

        } catch (err) {
            console.error("User authentication failed:", err);

            // If cookie is missing or token expired
            navigate("/login");
        }
    }, [navigate]);


    // 2. FETCH BOARDS
    const fetchBoards = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.get("/api/boards");

            setBoards(
                response.data.ownerBoards ||
                response.data.boards ||
                []
            );

        } catch (err) {
            console.error(err);

            setError(
                err.response?.data?.message ||
                "Failed to fetch boards."
            );

        } finally {
            setLoading(false);
        }
    }, []);


    // 3. RUN WHEN DASHBOARD LOADS
    useEffect(() => {
        getCurrentUser();
        fetchBoards();
    }, [getCurrentUser, fetchBoards]);


    // 4. CREATE BOARD
    const handleCreateBoard = async (e) => {
        e.preventDefault();

        if (!newBoard.title.trim()) return;

        try {
            setError("");

            await API.post("/api/boards", newBoard);

            setNewBoard({
                title: "",
                description: "",
            });

            setShowModal(false);

            fetchBoards();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to create board"
            );
        }
    };


    // 5. LOGOUT
    const handleLogout = async () => {
        try {
            await API.post("/api/auth/logout");

            // REMOVE THIS:
            // localStorage.removeItem("token");

            navigate("/login");

        } catch (err) {
            console.error("Logout failed", err);
        }
    };


    return {
        boards,
        user,
        showModal,
        setShowModal,
        newBoard,
        setNewBoard,
        error,
        loading,
        navigate,
        handleCreateBoard,
        handleLogout,
    };
};