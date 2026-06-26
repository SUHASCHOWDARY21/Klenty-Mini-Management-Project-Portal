let tasks = [];
let nextId = 1;

export const memoryTask = {
  getAllTasks: async ({ search, status, sortByDate }) => {
    let result = [...tasks];
    
    if (status) {
      result = result.filter(t => t.status === status);
    }
    
    if (search) {
      const lowerSearch = search.toLowerCase();
      result = result.filter(t => 
        t.title.toLowerCase().includes(lowerSearch) || 
        t.description.toLowerCase().includes(lowerSearch)
      );
    }
    
    result.sort((a, b) => {
      if (sortByDate === 'asc') {
        return new Date(a.createdAt) - new Date(b.createdAt);
      } else {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });

    return result;
  },

  getStats: async () => {
    const total = tasks.length;
    const pending = tasks.filter(t => t.status === 'Pending').length;
    const inProgress = tasks.filter(t => t.status === 'In Progress').length;
    const completed = tasks.filter(t => t.status === 'Completed').length;
    return { total, pending, inProgress, completed };
  },

  createTask: async (taskData) => {
    const newTask = {
      _id: String(nextId++),
      ...taskData,
      status: taskData.status || 'Pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    tasks.push(newTask);
    return newTask;
  },

  updateTask: async (id, updateData) => {
    const index = tasks.findIndex(t => t._id === id);
    if (index === -1) return null;
    
    tasks[index] = { ...tasks[index], ...updateData, updatedAt: new Date().toISOString() };
    return tasks[index];
  },

  deleteTask: async (id) => {
    const initialLength = tasks.length;
    tasks = tasks.filter(t => t._id !== id);
    return tasks.length < initialLength;
  }
};
