c// Import the Express framework to create a web server 
const express = require('express'); 
// Import route handlers for authentication-related endpoints (e.g., login, register) 
const authRoutes = require('./routes/auth'); 
// Import route handlers for order-related endpoints (e.g., create, retrieve orders) 
const orderRoutes = require('./routes/order'); 
// Create an instance of an Express application 
const app = express(); 
// Start the server on port 5000 and log a message when it starts 
app.listen(5000, () => console.log('Server is running at Port 5000')); 
// Mount the authRoutes middleware to handle requests starting with /api/auth 
app.use('/api/auth', authRoutes); 
// Mount the orderRoutes middleware to handle requests starting with /api/order 
app.use('/api/order', orderRoutes);
















/*const express = require('express');//express package
const app = express();//express function
app.listen(5000, () => console.log('Server running on port 5000'));

app.get('/test',(req,res) => res.send('KUNDEM PRANAV VENKAT'));//send request and response and send the output
app.use(express.json());

app.post('/api/test', (req, res) => {
    console.log(req.body);
    res.json({ message: 'Data received', data: req.body });
});

//import database
const db = require('./config/db');
app.get('/users',async(req,res)=>{
    const[rows]=await
    db.query('SELECT *FROM users');
    res.json(rows);
});

app.get('/orders',async(req,res)=>{
    const[rows]=await
    db.query('SELECT *FROM orders');
    res.json(rows);
});*/