import React from 'react';
import { format } from 'date-fns';
import { Edit2, Trash2, Calendar, ClipboardList } from 'lucide-react';
import clsx from 'clsx';

const statusColors = {
  'Pending': 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300 border border-amber-200 dark:border-amber-500/30 shadow-[0_0_15px_rgba(251,191,36,0.2)]',
  'In Progress': 'bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-500/20 dark:text-fuchsia-300 border border-fuchsia-200 dark:border-fuchsia-500/30 shadow-[0_0_15px_rgba(232,121,249,0.2)]',
  'Completed': 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30 shadow-[0_0_15px_rgba(52,211,153,0.2)]',
};

const TaskItem = ({ task, onEdit, onDelete }) => (
  <div className="group relative bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm border dark:border-gray-700/50 rounded-xl p-5 hover:bg-white/90 dark:hover:bg-gray-800/90 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-indigo-500/10 hover:-translate-y-1">
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-50/50 to-transparent dark:via-indigo-900/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl pointer-events-none" />
    <div className="relative flex justify-between items-start gap-4">
      <div className="space-y-2 flex-1">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:bg-clip-text group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-indigo-600 group-hover:to-purple-600 dark:group-hover:from-indigo-400 dark:group-hover:to-purple-400 transition-all duration-300">
            {task.title}
          </h3>
          <span className={clsx("w-max px-3 py-1 rounded-full text-xs font-semibold tracking-wide", statusColors[task.status])}>
            {task.status}
          </span>
        </div>
        <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed line-clamp-2">{task.description}</p>
        <div className="flex items-center gap-2 text-xs font-medium text-gray-500 dark:text-gray-400 pt-1">
          <Calendar size={14} className="text-indigo-500" />
          <span>{format(new Date(task.createdAt), 'MMM d, yyyy h:mm a')}</span>
        </div>
      </div>
      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0">
        <button
          onClick={() => onEdit(task)}
          className="p-2.5 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 dark:text-gray-400 dark:hover:text-indigo-400 dark:hover:bg-indigo-500/20 rounded-xl transition-all"
          title="Edit"
        >
          <Edit2 size={18} />
        </button>
        <button
          onClick={() => onDelete(task._id)}
          className="p-2.5 text-gray-500 hover:text-red-600 hover:bg-red-50 dark:text-gray-400 dark:hover:text-red-400 dark:hover:bg-red-500/20 rounded-xl transition-all"
          title="Delete"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  </div>
);

const TaskList = ({ tasks, loading, onEdit, onDelete }) => {
  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="animate-pulse bg-gray-100 dark:bg-gray-700 h-32 rounded-lg"></div>
        ))}
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="text-center py-16 px-4">
        <div className="bg-gray-100 dark:bg-gray-700 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <ClipboardList size={32} className="text-gray-400 dark:text-gray-500" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">No tasks found</h3>
        <p className="text-gray-500 dark:text-gray-400">Get started by creating a new task or try adjusting your filters.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <TaskItem key={task._id} task={task} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default TaskList;
