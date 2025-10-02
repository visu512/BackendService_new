const express = require('express');
const router = express.Router();
const { createUserDetails, getUserDetails } = require('../controllers/UserDetailsController');

router.post('/userdetails', createUserDetails);
router.get('/userdetails', getUserDetails);

module.exports = router;