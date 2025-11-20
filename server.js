const express =  require('express');
const morgan = require('morgan')

const PORT = process.env.PORT || 4000;

const app = express()

// middleware
app.use(morgan('dev'));
app.use(express.json());

// routes
app.use('/user', require('./routes/userRoutes'));

// use this route to setup the API documentation
app.get('/', (req, res) => {
    res.send('welcome to my api')
});







app.listen(PORT, () => {
    console.log('server running on port: ${PORT}');
})