import React from 'react';
import { ListTodo, Clock, PlayCircle, CheckCircle2 } from 'lucide-react';
import clsx from 'clsx';

const StatCard = ({ title, value, icon: Icon, colorClass }) => (
  <div className="glass-panel p-6 flex items-center gap-5 hover:scale-[1.02] transition-transform duration-300 rounded-2xl group">
    <div className={clsx("p-4 rounded-xl shadow-lg group-hover:animate-pulse", colorClass)}>
      <Icon size={28} className="drop-shadow-md" />
    </div>
    <div>
      <p className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-1">{title}</p>
      <p className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300">{value}</p>
    </div>
  </div>
);

const Dashboard = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard
        title="Total Tasks"
        value={stats.total}
        icon={ListTodo}
        colorClass="bg-gradient-to-br from-blue-400 to-indigo-600 text-white shadow-blue-500/30"
      />
      <StatCard
        title="Pending"
        value={stats.pending}
        icon={Clock}
        colorClass="bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-orange-500/30"
      />
      <StatCard
        title="In Progress"
        value={stats.inProgress}
        icon={PlayCircle}
        colorClass="bg-gradient-to-br from-fuchsia-400 to-purple-600 text-white shadow-purple-500/30"
      />
      <StatCard
        title="Completed"
        value={stats.completed}
        icon={CheckCircle2}
        colorClass="bg-gradient-to-br from-emerald-400 to-green-600 text-white shadow-green-500/30"
      />
    </div>
  );
};

export default Dashboard;
