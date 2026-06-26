import { Task } from '../models/Task.js';

export const mongoTask = {
  getAllTasks: async ({ search, status, sortByDate }) => {
    const query = {};
    if (status) query.status = status;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    
    let sortObj = { createdAt: -1 };
    if (sortByDate === 'asc') {
      sortObj = { createdAt: 1 };
    }

    return await Task.find(query).sort(sortObj);
  },

  getStats: async () => {
    const total = await Task.countDocuments();
    const pending = await Task.countDocuments({ status: 'Pending' });
    const inProgress = await Task.countDocuments({ status: 'In Progress' });
    const completed = await Task.countDocuments({ status: 'Completed' });
    return { total, pending, inProgress, completed };
  },

  createTask: async (taskData) => {
    const task = new Task(taskData);
    return await task.save();
  },

  updateTask: async (id, updateData) => {
    return await Task.findByIdAndUpdate(id, updateData, { new: true });
  },

  deleteTask: async (id) => {
    const task = await Task.findByIdAndDelete(id);
    return !!task;
  }
};
