const User = require('../models/User');

exports.createUser = async (req, res) => {
    try {
        const { name, email, age, city, state, dob } = req.body;
        const newUser = new User({ name, email, age, city, state, dob });
        await newUser.save();
        res.status(201).json({ message: 'User saved successfully', user: newUser });
    } catch (err) {
        res.status(500).json({ error: 'Failed to save user' });
    }
};

exports.getUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json(users);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch users' });
    }
};