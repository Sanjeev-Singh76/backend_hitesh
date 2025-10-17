requuire('dotenv').config();
const express = require('express');
const app = express();
const port = 3000;


app.get('/', (req, res) => {
    res.send('Hello World!');
})

app.get('/twitter', (req, res) => {
    res.send('twitter page');
})
app.get('/login', (req, res) => {
    res.send('Login page');
})

app.get('singup', (req,res) =>{
    res.send('Singup Page')
})

app.listen(process.env.PORT, () => {
    console.log(`Server Running  at http://localhost:${port}`)
})