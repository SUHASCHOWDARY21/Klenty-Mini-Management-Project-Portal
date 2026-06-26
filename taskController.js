import { taskRepository } from '../repositories/taskRepository.js';
import Joi from 'joi';

const taskSchema = Joi.object({
  title: Joi.string().required().trim(),
  description: Joi.string().required(),
  status: Joi.string().valid('Pending', 'In Progress', 'Completed').default('Pending')
});

export const getTasks = async (req, res, next) => {
  try {
    const { search, status, sortByDate } = req.query;
    const tasks = await taskRepository.getAllTasks({ search, status, sortByDate });
    res.json(tasks);
  } catch (error) {
    next(error);
  }
};

export const getStats = async (req, res, next) => {
  try {
    const stats = await taskRepository.getStats();
    res.json(stats);
  } catch (error) {
    next(error);
  }
};

export const createTask = async (req, res, next) => {
  try {
    const { error, value } = taskSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }
    const newTask = await taskRepository.createTask(value);
    res.status(201).json(newTask);
  } catch (error) {
    next(error);
  }
};

export const updateTask = async (req, res, next) => {
  try {
    const { error, value } = taskSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }
    const updatedTask = await taskRepository.updateTask(req.params.id, value);
    if (!updatedTask) return res.status(404).json({ message: 'Task not found' });
    res.json(updatedTask);
  } catch (error) {
    next(error);
  }
};

export const deleteTask = async (req, res, next) => {
  try {
    const success = await taskRepository.deleteTask(req.params.id);
    if (!success) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    next(error);
  }
};
