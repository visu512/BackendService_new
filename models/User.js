const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: String,
    city: String,
    state: String,
    dob: String,
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);

