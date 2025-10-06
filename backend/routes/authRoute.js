const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const AuthUser = require('../models/AuthUser')


const registerRoute = async(req,res) => {
    try {
        const {userId, userPassword} = req.body
        if(!userId || !userPassword) {
            return res.status(400).json({msg: "All Feilds Required"})
        }

        const existingUser = await AuthUser.findOne({userId})
        if(existingUser){
            return res.status(400).json({msg: "user already exists"})
        }

        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(userPassword, salt)

        const newUser = new AuthUser({userId, userPassword: hashedPassword})
        await newUser.save()

        return res.status(201).json({msg: "user register successfully"})
    } catch (error) {
        res.status(500).json({error: error.message})
    }
}

const loginRoute = async (req,res) => {
    try {
        const {userId, userPassword} = req.body

        if(!userId || !userPassword) {
            return res.status(400).json({msg: "Fill all feilds"})
        }

        const user = await AuthUser.findOne({userId})
        if(!user) {
            return res.status(400).json({msg: "User not found"})
        }

        const isMatch = await bcrypt.compare(userPassword, user.userPassword)
        if(!isMatch) {
            res.status(400).json({msg: "Invalid credential"})
        }

        const token = jwt.sign({id: user._id}, process.env.JWT_KEY, {expiresIn: "1h"})

        res.json({msg: "Login Sucessfully", token})
    } catch (error) {
        res.status(500).json({error: error.message})
    }
}

module.exports = {registerRoute, loginRoute}