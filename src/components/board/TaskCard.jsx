import React from 'react';

const TaskCard = ({ task, columnKey, onDelete, onStatusChange, onViewAI }) => {
    const handleDragStart = (e) => {
        e.dataTransfer.setData("taskId", task._id);
        e.dataTransfer.setData("taskObject", JSON.stringify(task));
    };

    return (
        <div
            draggable
            onDragStart={handleDragStart}
            className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 hover:border-indigo-300 transition-all duration-150 flex flex-col justify-between cursor-grab active:cursor-grabbing hover:shadow-md"
        >
            <div>
                <div className="flex justify-between items-start gap-2">
                    <h4 className={`font-semibold text-sm text-gray-800 break-words max-w-[85%] ${columnKey === 'done' ? 'line-through text-gray-400' : ''}`}>
                        {task.title}
                    </h4>
                    <button
                        onClick={() => onDelete(task._id)}
                        className="text-xl text-gray-400 hover:text-red-500 font-bold transition-colors p-1 rounded hover:bg-gray-100 line-none leading-none -mt-1"
                    >
                        &times;
                    </button>
                </div>
                <p className={`text-xs mt-1 line-clamp-2 break-words ${columnKey === 'done' ? 'text-gray-400' : 'text-gray-500'}`}>
                    {task.description}
                </p>

                {/* 📅 Render original User Hand-picked Due Date on the card body */}
                {task.dueDate && (
                    <div className="mt-2 flex items-center space-x-1 text-[11px] text-gray-400 bg-gray-50 px-2 py-1 rounded-md w-max border border-gray-100 select-none">
                        <span>📅 Due:</span>
                        <span className="font-semibold">
                            {new Date(task.dueDate).toLocaleDateString('en-GB')}
                        </span>
                    </div>
                )}
            </div>

            {/* Action footer segment */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-3 select-none">
                <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${task.priority?.toLowerCase() === 'high' ? 'bg-red-100 text-red-700' :
                    task.priority?.toLowerCase() === 'low' ? 'bg-green-100 text-green-700' :
                        'bg-yellow-100 text-yellow-700'
                    }`}>
                    {task.priority ? task.priority.charAt(0).toUpperCase() + task.priority.slice(1) : 'Medium'}
                </span>

                <div className="flex items-center space-x-2">
                    <button
                        onClick={() => onViewAI(task)}
                        className="text-[11px] font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-2 py-1 rounded-md transition"
                    >
                        ✨ AI View
                    </button>
                    <select
                        value={task.status || columnKey}
                        onChange={(e) => onStatusChange(task._id, task, e.target.value)}
                        className="text-[11px] bg-gray-50 border border-gray-200 rounded px-1.5 py-1 font-medium text-gray-600 focus:outline-none cursor-pointer"
                    >
                        <option value="todo">Todo</option>
                        <option value="in-progress">In Progress</option>
                        <option value="done">Done</option>
                    </select>
                </div>
            </div>
        </div>
    );
};

export default TaskCard;