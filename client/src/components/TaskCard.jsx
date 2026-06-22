import React from 'react';

const TaskCard = ({ task, onToggle, onEdit, onDelete }) => {
  const formattedDate = new Date(task.createdAt).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className={`group relative flex flex-col justify-between p-5 rounded-2xl border transition-all duration-200 ${
      task.completed
        ? 'bg-[#131a2c]/40 border-slate-800/80 opacity-75'
        : 'bg-[#151f32] border-[#223354] hover:border-primary-500/40 hover:shadow-lg hover:shadow-primary-950/10'
    }`}>
      <div>
        {/* Header (Title and Status badge) */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            {/* Custom Checkbox */}
            <button
              onClick={() => onToggle(task)}
              className={`mt-1 flex-shrink-0 w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                task.completed
                  ? 'bg-primary-600 border-primary-600 text-white'
                  : 'border-slate-500 hover:border-primary-500 hover:bg-slate-800'
              }`}
            >
              {task.completed && (
                <svg className="w-3.5 h-3.5 stroke-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>

            <h3 className={`font-semibold text-base transition-all ${
              task.completed ? 'text-slate-500 line-through' : 'text-slate-100'
            }`}>
              {task.title}
            </h3>
          </div>
          
          {/* Status Badge */}
          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-2xs font-semibold uppercase tracking-wider ${
            task.completed
              ? 'bg-slate-800/80 text-slate-400'
              : 'bg-emerald-950/60 text-emerald-400 border border-emerald-500/10'
          }`}>
            {task.completed ? 'Completed' : 'Pending'}
          </span>
        </div>

        {/* Description */}
        {task.description && (
          <p className={`mt-3 text-sm leading-relaxed pl-8 ${
            task.completed ? 'text-slate-600' : 'text-slate-400'
          }`}>
            {task.description}
          </p>
        )}
      </div>

      {/* Footer (Date & Actions) */}
      <div className="mt-5 pt-3 pl-8 border-t border-slate-800/40 flex items-center justify-between">
        <span className="text-2xs text-slate-500 font-medium">
          Created: {formattedDate}
        </span>

        <div className="flex items-center space-x-2">
          {/* Edit Action */}
          <button
            onClick={() => onEdit(task)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-all"
            title="Edit Task"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-2.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          </button>

          {/* Delete Action */}
          <button
            onClick={() => onDelete(task.id)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-950/20 transition-all"
            title="Delete Task"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
