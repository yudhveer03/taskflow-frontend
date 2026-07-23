import React from 'react';
import { useDashboard } from '../hooks/useDashboard';

const Dashboard = () => {
    const {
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
        } = useDashboard();

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col">
            {/* Global Workspace Header Navigation Bar */}
            <nav className="bg-white border-b border-gray-200 px-4 md:px-6 py-4 flex justify-between items-center shadow-sm select-none">
                <h1 className="text-xl md:text-2xl font-black tracking-tight text-indigo-600">TaskFlow Dashboard</h1>
                <button
                    onClick={handleLogout}
                    className="px-4 py-2 border border-red-200 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 transition duration-150"
                >
                    Logout
                </button>
            </nav>

            {/* Dashboard Content Canvas area */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1">
                <div className="flex flex-col sm:flex-row gap-4 justify-between sm:items-center mb-8">
                    <div>
                        <h2 className="text-xl font-extrabold text-gray-900 tracking-tight">My Boards</h2>
                        <p className="text-xs md:text-sm text-gray-400 mt-0.5">Select a board or create a new one to manage tasks</p>
                    </div>
                    <button
                        onClick={() => setShowModal(true)}
                        className="w-full sm:w-auto px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm rounded-xl shadow transition duration-150 text-center"
                    >
                        + Create Board
                    </button>
                </div>

                {error && (
                    <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-3 rounded-xl text-xs md:text-sm font-medium text-red-700 animate-fadeIn">
                        {error}
                    </div>
                )}

                {/* Grid Framework Execution Pipeline */}
                {loading ? (
                    <div className="text-center py-20 text-sm font-semibold text-gray-400">Loading your boards...</div>
                ) : boards.length === 0 ? (
                    <div className="text-center py-16 bg-white rounded-2xl border-2 border-dashed border-gray-200 px-4 max-w-xl mx-auto">
                        <p className="text-gray-400 text-sm mb-4">No boards found! Create your first board to start your projects workflow.</p>
                        <button
                            onClick={() => setShowModal(true)}
                            className="px-5 py-2.5 bg-indigo-50 text-indigo-600 font-bold text-xs rounded-xl hover:bg-indigo-100 transition duration-150"
                        >
                            Create First Board
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {boards.map((board) => (
                            <div
                                key={board._id}
                                onClick={() => navigate(`/board/${board._id}`)}
                                className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md hover:border-indigo-300 cursor-pointer transition-all duration-150 flex flex-col justify-between h-36 transform hover:-translate-y-0.5"
                            >
                                <div className="overflow-hidden">
                                    <h3 className="font-bold text-base text-gray-800 break-words line-clamp-1">{board.title}</h3>
                                    <p className="text-gray-400 text-xs mt-1 break-words line-clamp-2">{board.description || 'No board description sync setup.'}</p>
                                </div>
                                <div className="text-[11px] text-indigo-600 font-bold flex items-center justify-end select-none">
                                    Open Board &rarr;
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Create Board Structural Form Modal Template */}
            {showModal && (
                <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 max-w-md w-full p-6 animate-fadeIn">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-gray-900 tracking-tight">Create New Board</h3>
                            <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600 text-2xl font-bold leading-none">&times;</button>
                        </div>
                        <form onSubmit={handleCreateBoard} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase">Board Title *</label>
                                <input
                                    type="text" required
                                    value={newBoard.title}
                                    onChange={(e) => setNewBoard({ ...newBoard, title: e.target.value })}
                                    className="mt-1 block w-full px-3 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                                    placeholder="e.g., Personal / Work Projects"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase">Description</label>
                                <textarea
                                    value={newBoard.description}
                                    onChange={(e) => setNewBoard({ ...newBoard, description: e.target.value })}
                                    className="mt-1 block w-full px-3 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                                    placeholder="Brief details about the board workspace contents..."
                                    rows="3"
                                />
                            </div>
                            <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 mt-6">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="w-full sm:w-auto px-4 py-2 border border-gray-300 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50 transition"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="w-full sm:w-auto px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm rounded-xl shadow transition"
                                >
                                    Create Board
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;