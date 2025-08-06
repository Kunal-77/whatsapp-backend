// models/Message.js
const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
    meta_msg_id: String,
    wa_id: String,
    name: String,
    message: String,
    timestamp: Date,
    status: { type: String, default: "sent" },
});

// Force collection name to `processed_messages`
module.exports = mongoose.model('Message', messageSchema, 'processed_messages');
