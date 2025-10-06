const mongoose = require('mongoose')

const authUserSchema = new mongoose.Schema({
    userId: {type: String, required: true, unique: true},
    userPassword: {type: String, required: true}
})

module.exports = mongoose.model('AuthUser', authUserSchema)