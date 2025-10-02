const UserDetails = require('../models/UserDetails');

exports.createUserDetails = async (req, res) => {
    try {
        const { name, village, income, tax, country, zip, dob } = req.body;
        const newUserDetails = new UserDetails({ name, village, income, tax, country, zip, dob });
        await newUserDetails.save();
        res.status(201).json({ message: 'User details saved successfully' });
    } catch (err) {
        res.status(500).json({ error: 'Failed to save user details' });
    }
};

exports.getUserDetails = async (req, res) => {
    try {
        const userDetails = await UserDetails.find();
        res.status(200).json(userDetails);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch user details' });
    }
};