const express = require('express');
const { getAllUsers, getUserById } = require("../controllers/userController");


//Router
const userRouter = express.Router();

/**
 * GET /user/
 */
userRouter.get('/', (req, res) =>  {
    res.send('sending all users...')
});

// userRouter.get('/username', (req, res) => {
//     res.send(`data for user: ${req.param.username}`)
// });

/**
 * Get /api/user
 */
userRouter.get("/", getAllUsers)

/**
 * Get /user/id
 */
userRouter.get('/:id', (req, res) => {
    res.send(`data for user: ${req.param.id}`)
})

module.exports = userRouter;