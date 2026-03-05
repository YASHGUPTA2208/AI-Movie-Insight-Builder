require('dotenv').config();

const http = require('http');
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const userrouter = require('./Router/Userrouter');
const filmrouter = require('./Router/Filmrouter');

const index = express();

// 🔥 ENABLE CORS
index.use(cors());

// Parse JSON
index.use(express.json());

// Routes
index.use('/api/user', userrouter);
index.use(`/api/film`,filmrouter)

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("✅ MongoDB Connected"))
.catch((err) => console.log(err));

const port = process.env.PORT || 3000;

const server = http.createServer(index);

server.listen(port, () => {
    console.log(`🚀 Server running at http://localhost:${port}`);
});