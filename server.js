const express = require('express');
const app = express(); //server instance created

app.listen(3000, ()=> console.log("listening at 3000")); //server start

app.get('/', (req,res) => {
    res.send('Hello Nvnit!')
})

app.get('/about', (req,res) => {
    res.send('About page!')
})