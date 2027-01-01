const express = require('express');
const app = express();
app.use(express.json());

let tasks = [{ id: 1, title: 'Learn REST', done: false }];
let nextId = 2;

const find = (req) => tasks.find((t) => t.id === Number(req.params.id));
const notFound = (res) => res.status(404).json({ error: 'Task not found' });

// Returns an error message, or null if the body is valid
function validate(body) {
  if (!body || typeof body.title !== 'string' || !body.title.trim()) return 'title is required (non-empty string)';
  if (body.done !== undefined && typeof body.done !== 'boolean') return 'done must be true or false';
  return null;
}

app.get('/tasks', (req, res) => res.json(tasks));

app.get('/tasks/:id', (req, res) => {
  const task = find(req);
  if (!task) return notFound(res);
  res.json(task);
});

app.post('/tasks', (req, res) => {
  const error = validate(req.body);
  if (error) return res.status(400).json({ error });
  const task = { id: nextId++, title: req.body.title.trim(), done: req.body.done ?? false };
  tasks.push(task);
  res.status(201).location(`/tasks/${task.id}`).json(task);
});

// PUT replaces the whole task, so an omitted "done" resets to false
app.put('/tasks/:id', (req, res) => {
  const task = find(req);
  if (!task) return notFound(res);
  const error = validate(req.body);
  if (error) return res.status(400).json({ error });
  task.title = req.body.title.trim();
  task.done = req.body.done ?? false;
  res.json(task);
});

app.delete('/tasks/:id', (req, res) => {
  const task = find(req);
  if (!task) return notFound(res);
  tasks = tasks.filter((t) => t !== task);
  res.status(204).end();
});

app.use((req, res) => res.status(404).json({ error: 'Route not found' }));

// Malformed JSON and other errors also answer in JSON
app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({ error: status === 400 ? 'Invalid JSON' : 'Request failed' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Listening on http://localhost:${PORT}`));
