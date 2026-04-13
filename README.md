# Simple Todo API

A REST API for managing todos built with Node.Js and Express.

## Live Demo
https://simple-todo-api-tib9.onrender.com

- Note: Server may take 30 - 60 seconds to wake up on first request
- (free version spins down after inactivity) 😅

## EndPoints

| Method  |  Endpoint   |    Description     |
|---------|-------------|--------------------|
|  GET    |  /todos     | Get all todos      |
|  POST   |  /todos     | Create a new todo  |
|  GET    |  /todos/:id | Get a single todo  |
|  PATCH  |  /todos/:id | Update a todo      |
|  DELETE |  /todos/:id | Delete a todo      |

## Technologies
- Node.js
- Express

## How to Run locally
1. Clone the Repo
   git clone https://github.com/Zentoji-pix/simple-todo-api.git

2. Install dependencies
   npm install

3. Create a .env file
   add whattever port you want to run it on e.g
   PORT = 3005 

4. Start the server
   npm start

## Sample Request
POST /todos
{
"task": "check Readme"
"completed": false
}

## Incoming Additions
- [ ] MongoDB integration
- [ ] User authentication
- [ ] Input Validation
