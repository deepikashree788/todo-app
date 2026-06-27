const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let todos = require("./todos.json");

app.get("/todos", (req, res) => {
    res.json(todos);
});

app.get("/todos/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const todo = todos.find(t => t.id === id);

    if (!todo) {
        return res.status(404).json({ message: "Todo not found" });
    }

    res.json(todo);
});
// POST - Add Todo
app.post("/todos", (req, res) => {
    const newTodo = {
        id: todos.length + 1,
        title: req.body.title,
        description: req.body.description,
        completed: false
    };

    todos.push(newTodo);

    res.status(201).json(newTodo);
});
const PORT = 3000;
// POST - Add Todo
app.post("/todos", (req, res) => {

    const newTodo = {
        id: todos.length + 1,
        title: req.body.title,
        description: req.body.description,
        completed: false
    };

    todos.push(newTodo);

    res.status(201).json(newTodo);

});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});