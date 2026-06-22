import React, { useState, useEffect } from 'react';

const TaskForm = ({ onSubmit, initialTask = null, onCancel }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [completed, setCompleted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialTask) {
      setTitle(initialTask.title || '');
      setDescription(initialTask.description || '');
      setCompleted(initialTask.completed || false);
    } else {
      setTitle('');
      setDescription('');
      setCompleted(false);
    }
    setError('');
  }, [initialTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Task title is required.');
      return;
    }
    onSubmit({
      title: title.trim(),
      description: description.trim() || null,
      completed
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm transition-opacity duration-300">
      <div 
        className="w-full max-w-md bg-[#0e1626] border border-slate-800 rounded-3xl overflow-hidden shadow-2xl transform scale-100 transition-all duration-300"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-100">
            {initialTask ? 'Edit Task' : 'Add New Task'}
          </h2>
          {onCancel && (
            <button 
              onClick={onCancel}
              className="text-slate-400 hover:text-white transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 bg-red-950/30 border border-red-500/20 text-red-400 rounded-xl text-sm font-medium">
              {error}
            </div>
          )}

          {/* Title Input */}
          <div className="space-y-1">
            <label htmlFor="task-title" className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Task Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="task-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Finish landing page layout"
              className="w-full px-4 py-3 bg-[#131b2e] border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all duration-200"
              maxLength={100}
            />
          </div>

          {/* Description Input */}
          <div className="space-y-1">
            <label htmlFor="task-desc" className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Description
            </label>
            <textarea
              id="task-desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Include mobile responsiveness check and dark mode styles."
              rows={4}
              className="w-full px-4 py-3 bg-[#131b2e] border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all duration-200 resize-none"
              maxLength={500}
            />
          </div>

          {/* Status Checkbox (only show when editing) */}
          {initialTask && (
            <div className="flex items-center space-x-3 pt-2">
              <input
                type="checkbox"
                id="task-completed"
                checked={completed}
                onChange={(e) => setCompleted(e.target.checked)}
                className="w-4 h-4 text-primary-600 bg-slate-900 border-slate-800 rounded focus:ring-primary-500 focus:ring-offset-slate-900 focus:ring-2"
              />
              <label htmlFor="task-completed" className="text-sm font-semibold text-slate-300 cursor-pointer select-none">
                Mark as Completed
              </label>
            </div>
          )}

          {/* Footer Actions */}
          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-800/40">
            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="px-5 py-2.5 text-sm font-semibold text-slate-400 hover:text-white transition-colors"
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              className="px-5 py-2.5 bg-gradient-to-r from-primary-600 to-emerald-500 hover:from-primary-500 hover:to-emerald-400 text-white font-semibold text-sm rounded-xl shadow-lg shadow-primary-500/10 hover:shadow-primary-500/20 hover:scale-[1.02] active:scale-95 transition-all duration-200"
            >
              {initialTask ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;
