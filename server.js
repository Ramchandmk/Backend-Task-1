const express = require('express')
const app = express()
const port = 5000

app.use(express.json());

// ---------------- MOVIES DATA ----------------
const movies = [
  { id: 1, title: "Inception", description: "Dream based story", img: "img1.jpg", status: "Most Popular" },
  { id: 2, title: "Interstellar", description: "Space travel story", img: "img2.jpg", status: "Most Popular" },
  { id: 3, title: "Dark Knight", description: "Batman vs Joker", img: "img3.jpg", status: "Average" },
  { id: 4, title: "Random Movie", description: "Some story", img: "img4.jpg", status: "Flop" }
]

// ---------------- TASKS DATA ----------------
let tasks = [];

// ---------------- GET METHODS ----------------

// i) Get all movies + filter by status
app.get('/api/movies', (req, res) => {
    const status = req.query.status;

    if (status) {
        const filtered = movies.filter(
            m => m.status.toLowerCase() === status.toLowerCase()
        );
        if (filtered.length === 0) {
            return res.status(404).send("No movies found");
        }
        return res.json(filtered);
    }

    res.json(movies);
});

// ii) Get movie by name (title)
app.get('/api/movies/:title', (req, res) => {
    const movie = movies.find(
        m => m.title.toLowerCase() === req.params.title.toLowerCase()
    );

    if (!movie) return res.status(404).send("Movie not found");

    res.json(movie);
});

// T4: Get tasks by status
app.get('/api/tasks', (req, res) => {
    const status = req.query.status;

    if (status) {
        const filtered = tasks.filter(
            t => t.status.toLowerCase() === status.toLowerCase()
        );
        if (filtered.length === 0) {
            return res.status(404).send("No tasks found");
        }
        return res.json(filtered);
    }

    res.json(tasks);
});

// ---------------- POST METHODS ----------------

// T3: Create Task
app.post('/api/tasks', (req, res) => {
    const { title, description, status } = req.body;

    if (!title || !description || !status) {
        return res.status(400).send("All fields are required");
    }

    const newTask = {
        id: tasks.length + 1,
        title,
        description,
        createdAt: new Date(),
        status
    };

    tasks.push(newTask);

    res.status(201).json(newTask);
});

// ---------------- PUT METHOD ----------------

// Update ONLY active tasks
app.put('/api/tasks/:id', (req, res) => {
    const task = tasks.find(t => t.id == req.params.id);

    if (!task) return res.status(404).send("Task not found");

    // condition: only active update allowed
    if (task.status !== "active") {
        return res.status(400).send("Can't update pending/completed tasks");
    }

    const { title, description, status } = req.body;

    // validation
    if (!title || !description || !status) {
        return res.status(400).send("All properties are required");
    }

    task.title = title;
    task.description = description;
    task.status = status;

    res.json({ message: "Task updated", task });
});

// ---------------- DELETE METHOD ----------------

// Delete using QUERY PARAM (different method )
app.delete('/api/tasks', (req, res) => {
    const id = parseInt(req.query.id);

    if (!id) return res.status(400).send("ID is required");

    const index = tasks.findIndex(t => t.id === id);

    if (index === -1) return res.status(404).send("Task not found");

    const deletedTask = tasks.splice(index, 1);

    res.json({
        message: "Task deleted successfully",
        task: deletedTask
    });
});

// ---------------- SERVER ----------------
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});