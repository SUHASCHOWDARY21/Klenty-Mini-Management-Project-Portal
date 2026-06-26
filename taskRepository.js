import { isUsingMemoryDb } from '../config/db.js';
import { mongoTask } from './mongoTask.js';
import { memoryTask } from './memoryTask.js';

export const taskRepository = {
  get repo() {
    return isUsingMemoryDb ? memoryTask : mongoTask;
  },

  getAllTasks(query) {
    return this.repo.getAllTasks(query);
  },
  getStats() {
    return this.repo.getStats();
  },
  createTask(data) {
    return this.repo.createTask(data);
  },
  updateTask(id, data) {
    return this.repo.updateTask(id, data);
  },
  deleteTask(id) {
    return this.repo.deleteTask(id);
  }
};
