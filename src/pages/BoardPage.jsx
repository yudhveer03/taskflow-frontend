import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useBoard } from '../hooks/useBoard';
import TaskColumn from '../components/board/TaskColumn';
import CreateTaskModal from '../components/board/CreateTaskModal';
import AiDetailsModal from '../components/board/AiDetailsModal';

const BoardPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    // Custom hook invocation mapping all functions natively
    const {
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
    } = useBoard(id);

    if (loading) return <div className="min-h-screen flex items-center justify-center bg-gray-50 text-gray-500 font-medium">Processing Kanban Board...</div>;
    if (error) return <div className="min-h-screen flex items-center justify-center bg-gray-50 text-red-500 font-medium">{error}</div>;

    return (
        <div className="min-h-screen bg-gray-100 text-gray-900 flex flex-col">
            {/* Header Module */}
            <header className="bg-white border-b border-gray-200 px-4 py-4 md:px-6 flex flex-col sm:flex-row gap-4 justify-between sm:items-center shadow-sm">
                <div>
                    <button onClick={() => navigate('/dashboard')} className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition mb-1 block">&larr; Back to Dashboard</button>
                    <h1 className="text-xl md:text-2xl font-bold text-gray-800">{board?.title || 'Board'}</h1>
                    <p className="text-xs md:text-sm text-gray-500">{board?.description || 'No description provided'}</p>
                </div>
                <button onClick={() => setShowModal(true)} className="w-full sm:w-auto px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm rounded-xl shadow transition text-center">+ Add New Task</button>
            </header>

            {/* Main Grid Viewport Layout */}
            <main className="flex-1 p-4 md:p-6 overflow-x-auto flex flex-col md:flex-row gap-6 items-stretch md:items-start">
                <TaskColumn title="⏳ Todo" columnKey="todo" tasks={getTasksByStatus('todo')} onDrop={handleDrop} onClear={handleClearColumn} onDeleteTask={handleDeleteTask} onStatusChange={handleStatusChange} onViewAI={setSelectedTask} />
                <TaskColumn title="🔄 In Progress" columnKey="in-progress" tasks={getTasksByStatus('in-progress')} onDrop={handleDrop} onClear={handleClearColumn} onDeleteTask={handleDeleteTask} onStatusChange={handleStatusChange} onViewAI={setSelectedTask} />
                <TaskColumn title="✅ Done" columnKey="done" tasks={getTasksByStatus('done')} onDrop={handleDrop} onClear={handleClearColumn} onDeleteTask={handleDeleteTask} onStatusChange={handleStatusChange} onViewAI={setSelectedTask} />
            </main>

            {/* Creation Form popup overlay modal */}
            <CreateTaskModal
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                taskForm={taskForm}
                setTaskForm={setTaskForm}
                onSubmit={handleCreateTask}
            />

            {/* Smart Gemini AI estimate detail overview sheet popup modal */}
            <AiDetailsModal
                task={selectedTask}
                onClose={() => setSelectedTask(null)}
            />
        </div>
    );
};

export default BoardPage;