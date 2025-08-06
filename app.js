const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const socketIO = require('socket.io');
require('dotenv').config();

const app = express();
const server = http.createServer(app);

//  Use environment variable for frontend URL
const FRONTEND_ORIGIN = process.env.FRONTEND_URL || 'http://localhost:3000';

//  CORS for HTTP routes
app.use(cors({
    origin: FRONTEND_ORIGIN,
    methods: ['GET', 'POST'],
    credentials: true
}));

app.use(express.json());

//  Setup Socket.IO with proper CORS
const io = socketIO(server, {
    cors: {
        origin: FRONTEND_ORIGIN,
        methods: ['GET', 'POST']
    }
});

// Attach io instance to app (for emitting inside routes)
app.set('io', io);

//  WebSocket connection
io.on('connection', (socket) => {
    console.log('A client connected');

    socket.on('disconnect', () => {
        console.log('A client disconnected');
    });
});

//  MongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB error:', err));

//  Routes
const messageRoutes = require('./routes/messages');
app.use('/api/messages', messageRoutes);

//  Start backend
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
