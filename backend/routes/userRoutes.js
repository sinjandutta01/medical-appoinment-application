const express = require('express');
const router = express.Router();
const {login,register,getUsers} = require('../controllers/userController');

router.post('/register', register);
router.post('/login', login);
router.get('/', getUsers); // 👈 new route


module.exports = router;
