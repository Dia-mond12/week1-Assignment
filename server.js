const express = require('express');
const app = express();
app.use(express.json());

app.get('/', (req, res) => res.send('My week 2 API!'));

app.post('/user', (req, res) => {
    const { name, email } =req.body ;
   
    if (!name || !email) return res.status(400).json( { error: "Missing fields"});
    // Simulate DB save
    res.status(201).send({ message:  `Hello, ${name}! (${email})` });
});

app.get('/user/:id', (req, res) => {
    res.json({ id: req.params.id, name: 'Sample User' });
});

app.listen(3001, () => console.log('API live on port 3001'));