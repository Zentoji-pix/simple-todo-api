require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

app.use(express.json());

// in memory data
let todos = [
    {id: 1, task: 'Finish week 4 slides', completed: false},
    {id: 2, task: 'Deploy API', completed: false},
];

// Log all requests
app.use((req, res, next) => {
    console.log(`${req.method}, ${req.url}, ${new Date()}`);
    next();
});

// response time
app.use((req, res, next) =>{
    const startTime = Date.now();
    const time = res.on('finish', () =>{
        console.log(`The request took ${new Date() - startTime} ms`);
    });
    next();
})

// Get all todos
app.get("/todos", (req, res) =>{
    res.status(200).json(todos);
});

const inputValidation = (req, res, next) =>{
    const { task } = req.body
    if (!task) return res.status(400).json({error: "The Task field is required"});
    next();
};

// Post new Todo
app.post("/todos", inputValidation, (req, res) => {
    const {task} = req.body;
    const newTodo = { id: todos.length + 1, task, completed: false };
    todos.push(newTodo);
    res.status(201).json(newTodo)
});

// Get specific Todo
app.get("/todos/:id", (req, res) =>{
    const id = parseInt(req.params.id);
    const todo = todos.find((t) => t.id === id);
    if (!todo)
        {
            const error = new Error('Not found');
            error.statusCode = 404;
            next(error);
        };
    res.status(200).json({todo})
});

// Update specific Todo
app.patch("/todos/:id", (req, res, next) =>{
    const id = parseInt(req.params.id);
    const todo = todos.find((t) => t.id === id);
    if (!todo) 
        {
            const error = new Error('Not found');
            error.statusCode = 404;
            next(error);
        };
    Object.assign(todo, req.body)
    res.status(200).json({todo})
});

// Delete specific todo
app.delete("/todos/:id", (req, res, next) =>{
    const id = parseInt(req.params.id);
    const lenBefore = todos.length;
    todos = todos.filter((t) => t.id !== id)
    if (todos.length === lenBefore)
        {
            const error = new Error('Not found');
            error.statusCode = 404;
            next(error);
        };
    res.status(204).send();
});

// Error handling
app.use((err, req, res, next) =>{   
    console.error(err.stack);
    const status = err.statusCode || 500;
    res.status(status).json({error: err.message});
});

const PORT = process.env.PORT || 3000 ;

app.listen(PORT, () =>{
    console.log(`API is live on ${PORT}`);
});