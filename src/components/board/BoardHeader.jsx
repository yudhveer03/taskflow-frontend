import React from "react";

const BoardHeader = ({ board, onBack, onCreateTask }) => {
    return (
        <header className="bg-white border-b border-gray-200 px-4 py-4 md:px-6 flex flex-col sm:flex-row gap-4 justify-between sm:items-center shadow-sm">

            <div>
                <button
                    onClick={onBack}
                    className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition mb-1 block"
                >
                    &larr; Back to Dashboard
                </button>

                <h1 className="text-xl md:text-2xl font-bold text-gray-800">
                    {board?.title || "Board"}
                </h1>

                <p className="text-xs md:text-sm text-gray-500">
                    {board?.description || "No description provided"}
                </p>
            </div>

            <button
                onClick={onCreateTask}
                className="w-full sm:w-auto px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm rounded-xl shadow transition duration-150"
            >
                + Add New Task
            </button>

        </header>
    );
};

export default BoardHeader;