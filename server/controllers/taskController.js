import Task from '../models/Task.js';

export const getTasks = async (req, res) => {
  const tasks = await Task.find({ userId: req.userId });
  res.json(tasks);
};

export const addTask = async (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: 'Title required' });

  const task = await Task.create({ title, userId: req.userId });
  res.status(201).json(task);
};

export const updateTask = async (req, res) => {
  const { title, status } = req.body;
  const updated = await Task.findOneAndUpdate(
    { _id: req.params.id, userId: req.userId },
    { title, status },
    { new: true }
  );
  if (!updated) return res.status(404).json({ error: 'Task not found or unauthorized' });
  res.json(updated);
};

export const deleteTask = async (req, res) => {
  const deleted = await Task.findOneAndDelete({ _id: req.params.id, userId: req.userId });
  if (!deleted) return res.status(404).json({ error: 'Task not found' });
  res.status(204).end();
};
