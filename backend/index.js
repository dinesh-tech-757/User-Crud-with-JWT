const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const jwt = require('jsonwebtoken')
const dotenv = require('dotenv')
dotenv.config()
const  {registerRoute, loginRoute}  = require('./routes/authRoute')
const {addUsers, getUsers, updateUsers, deleteUsers} = require('./routes/usersRoute')
const app = express()
app.use(express.json())
app.use(cors())

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("DB Connected"))
.catch(err => console.log(err))

const authMiddleware = (req, res, next) => {
    const token = req.header("Authorization")
    if (!token) return res.status(401).json({msg: "No token, Access denied"})

    try {
        const verified = jwt.verify(token, process.env.JWT_KEY)
        req.user = verified
        next()
    } catch (err) {
        res.status(400).json({msg: "Invalid token"})
    }
}

app.post('/register', registerRoute)
app.post('/login', loginRoute)
app.post('/add-user', addUsers)
app.get('/get-user', getUsers)
app.put('/add-user/:id', updateUsers)
app.delete('/add-user/:id', deleteUsers)
app.get('/profile', authMiddleware, (req,res) => {
    res.json({msg: "Protected route", user: req.user})
})


app.listen(3000, () => console.log("server connect dood"))