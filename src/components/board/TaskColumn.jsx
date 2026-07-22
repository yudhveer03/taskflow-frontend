import React from 'react';
import TaskCard from './TaskCard';

const TaskColumn = ({ columnKey, title, tasks, onDrop, onClear, onDeleteTask, onStatusChange, onViewAI }) => {
    const badgeColors = {
        'todo': 'bg-gray-200 text-gray-700',
        'in-progress': 'bg-indigo-100 text-indigo-700',
        'done': 'bg-emerald-100 text-emerald-700'
    };

    return (
        <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => onDrop(e, columnKey)}
            className="w-full md:w-80 bg-gray-50 border border-gray-200 rounded-2xl p-4 flex flex-col max-h-[70vh] md:max-h-[80vh] min-h-[250px] md:min-h-[500px] shrink-0 shadow-sm"
        >
            {/* Head section controls */}
            <div className="flex justify-between items-center mb-4 select-none">
                <div className="flex items-center space-x-2">
                    <h3 className="font-bold text-gray-700 uppercase tracking-wider text-xs md:text-sm">{title}</h3>
                    <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${badgeColors[columnKey]}`}>
                        {tasks.length}
                    </span>
                </div>

                {tasks.length > 0 && (
                    <button
                        onClick={() => onClear(columnKey)}
                        className="text-[11px] font-semibold text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 px-2 py-1 rounded-lg transition"
                    >
                        Clear All
                    </button>
                )}
            </div>

            {/* Inner grid viewport list */}
            <div className="space-y-3 overflow-y-auto flex-1 pr-0.5 min-h-[150px]">
                {tasks.length === 0 ? (
                    <p className="text-gray-400 text-xs py-8 md:py-12 text-center select-none border-2 border-dashed border-gray-200 rounded-xl bg-white/50">
                        Drop tasks here
                    </p>
                ) : (
                    tasks.map(task => (
                        <TaskCard
                            key={task._id}
                            task={task}
                            columnKey={columnKey}
                            onDelete={onDeleteTask}
                            onStatusChange={onStatusChange}
                            onViewAI={onViewAI}
                        />
                    ))
                )}
            </div>
        </div>
    );
};

export default TaskColumn;