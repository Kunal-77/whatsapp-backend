const express = require('express');
const router = express.Router();
const Message = require('../models/Message');

// Get all chats grouped by wa_id
router.get('/', async (req, res) => {
    try {
        const messages = await Message.find().sort({ timestamp: 1 });
        res.json(messages);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch messages' });
    }
});

// Send message (store only) + emit via WebSocket
router.post('/send', async (req, res) => {
    try {
        const { wa_id, name, message } = req.body;

        const newMsg = new Message({
            wa_id,
            name,
            message,
            timestamp: new Date(),
            status: "sent"
        });

        const savedMessage = await newMsg.save();

        // Emit real-time event
        const io = req.app.get('io'); // get io instance from app.js
        io.emit('newMessage', savedMessage); // emit event to all clients

        res.json(savedMessage);
    } catch (error) {
        res.status(500).json({ error: 'Failed to send message' });
    }
});

module.exports = router;
