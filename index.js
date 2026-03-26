const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

const users = [
  { id: 1, name: "Geralt" },
  { id: 2, name: "Ciri" }
];

app.get('/', (req, res) => {
    res.send('hai:3');
});

app.get('/users', (req, res) => {
    res.json(users);
});

app.post('/users', (req, res) => {
    const newUser = req.body;
    users.push(newUser);
    res.status(201).json(newUser);
});

app.delete('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    users = users.filter(user => user.id !== userId);
    res.json({message: "Törölve"});
});

app.listen(port, () => {
    console.log("lol");
});