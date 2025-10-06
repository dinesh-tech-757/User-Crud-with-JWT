const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    userName: {type: String, required:true},
    userAge: {type: Number, required: true}
})

module.exports = new mongoose.model("User", userSchema)