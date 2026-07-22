import React from 'react';

const AiDetailsModal = ({ task, onClose }) => {
    if (!task) return null;

    return (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-60 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-5 md:p-6 border border-gray-200 relative overflow-hidden max-h-[90vh] flex flex-col">
                <div className="flex justify-between items-start mb-4 border-b border-gray-100 pb-3 shrink-0">
                    <div>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${task.priority?.toLowerCase() === 'high' ? 'bg-red-100 text-red-700' :
                            task.priority?.toLowerCase() === 'low' ? 'bg-green-100 text-green-700' :
                                'bg-yellow-100 text-yellow-700'
                            }`}>
                            {task.priority || 'Medium'} Priority
                        </span>
                        <h3 className="text-lg md:text-xl font-bold text-gray-900 mt-1 break-words pr-4">{task.title}</h3>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 font-bold text-3xl leading-none">&times;</button>
                </div>
                <div className="space-y-4 overflow-y-auto flex-1 pr-1">
                    <div>
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Description</h4>
                        <p className="text-sm text-gray-600 mt-1 bg-gray-50 p-3 rounded-xl border border-gray-100 break-words">
                            {task.description || "No description provided for this task."}
                        </p>
                    </div>
                    <div className="border-t border-dashed border-gray-200 pt-3">
                        <div className="flex items-center space-x-1.5 mb-2">
                            <span className="text-base">✨</span>
                            <h4 className="text-sm font-extrabold text-indigo-700 uppercase tracking-wide">Gemini AI Smart Estimate</h4>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                            <div className="bg-indigo-50/50 p-3 rounded-xl border border-indigo-100/60">
                                <span className="text-xs font-medium text-indigo-600 block">⚙️ Estimated Effort</span>
                                <span className="text-sm font-bold text-gray-800 block mt-0.5">{task.estimatedEffort || "Not Available"}</span>
                            </div>
                            <div className="bg-purple-50/50 p-3 rounded-xl border border-purple-100/60">
                                <span className="text-xs font-medium text-purple-600 block">📅 AI Estimated Target Date</span>
                                <span className="text-sm font-bold text-gray-800 block mt-0.5">
                                    {/* 🌟 USER-WANTED SIMPLE FIX: 
                                       Agar backend se aiEstimatedDate milegi to show karega, nahi to strictly "Date Not Available" dikhayega */}
                                    {task.aiEstimatedDate ? (
                                        new Date(task.aiEstimatedDate).toLocaleDateString('en-GB')
                                    ) : (
                                        "Date Not Available"
                                    )}
                                </span>
                            </div>
                        </div>
                        <div className="bg-gradient-to-r from-indigo-50/30 to-purple-50/30 p-3 rounded-xl border border-gray-100">
                            <span className="text-xs font-bold text-gray-500 block mb-1">🧠 AI Reasoning & Breakdown:</span>
                            <p className="text-xs text-gray-600 leading-relaxed italic break-words">
                                {task.reasoning === "AI estimate could not be generated." ? (
                                    <span className="text-red-500 font-medium">⚠️ Backend Gemini AI Key Quota Exhausted.</span>
                                ) : (
                                    `"${task.reasoning || "AI estimate breakdown could not be generated."}"`
                                )}
                            </p>
                        </div>
                    </div>
                </div>
                <div className="flex justify-end mt-4 pt-3 border-t border-gray-100 shrink-0">
                    <button onClick={onClose} className="w-full sm:w-auto text-center px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-xs rounded-xl transition">
                        Close View
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AiDetailsModal;