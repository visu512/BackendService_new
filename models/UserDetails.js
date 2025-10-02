const mongoose = require('mongoose');

const UserDetailsSchema = new mongoose.Schema({
    name: String,
    village: String,
    income: String,
    tax: String,
    country: String,
    zip: String,
    dob: String,
}, { timestamps: true });

module.exports = mongoose.model('UserDetails', UserDetailsSchema);