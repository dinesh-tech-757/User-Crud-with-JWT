const Users = require("../models/Users")


const addUsers = async (req, res) => {
    try {
        const {userName, userAge} = req.body
        console.log(req.body)

    if(!userName || !userAge) {
        return res.status(400).json({msg: "All feilds required"})
    }
        const newUser = new Users({userName, userAge: Number(userAge)})
        await newUser.save()
        res.status(201).json({msg: "added sucessfully"})
        
    } catch (error) {
        console.error(error)
        res.status(500).json({error:error.message})
    }
}

const getUsers = async (req,res) => {
    try {
        const users = await Users.find()
        res.json(users)
    } catch (error) {
        res.status(500).json({error: error.message})
    }
}

const updateUsers = async (req, res) => {
    try {
        const {id} = req.params
        const {userName, userAge} = req.body

        const updatedUser = await Users.findByIdAndUpdate(
            id,
            {userName, userAge: Number(userAge)},
            {new: true, runValidators: true}
        )

        if(!updatedUser) {
            return res.status(400).json({msg: "User not found"})
        }
        res.json({msg: "Updated Successfully", user: updatedUser})
    } catch (error) {
        res.status(500).json({error: error.message})
    }
}

const deleteUsers = async (req, res) => {
    try {
        const {id} = req.params

        const deletedUser = await Users.findByIdAndDelete(id)

        if(!deletedUser){
            res.status(400).json({msg: "User not found"})
        }
        res.json({msg: "Deleted Successfully"})
    } catch (error) {
        res.status(500).json({error: error.message})
    }
}
module.exports = {addUsers, getUsers, updateUsers, deleteUsers}