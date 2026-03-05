const express = require('express');
const { register, getUserProfile, login } = require('../Controller/UserController');
const protect = require('../Middlewear/Jwt');

const userrouter = express.Router();

userrouter.post('/register',register);
userrouter.post('/login',login);
userrouter.get('/profile',protect,getUserProfile);
module.exports = userrouter;