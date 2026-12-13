const express = require('express');
const app = express();

app.use(express.json());

const notes =[];

app.post('/notes', (req, res) => {
    console.log(req.body);
    const note = req.body;
    notes.push(note);
    res.status(201).send({ message: 'Note created successfully', note });
});

app.get('/notes', (req, res) => {
    res.status(200).send({ notes });
});

module.exports = app;
