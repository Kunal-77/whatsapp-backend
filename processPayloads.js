const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config();

const Message = require('./models/Message');

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.error("MongoDB error:", err));

// Path to payload folder
const folderPath = './payloads';

fs.readdirSync(folderPath).forEach(file => {
    const content = fs.readFileSync(path.join(folderPath, file), 'utf-8');
    const data = JSON.parse(content);

    //  CASE 1: Webhook format - Message payload
    if (data.payload_type === "whatsapp_webhook") {
        try {
            const value = data.metaData.entry?.[0]?.changes?.[0]?.value;

            //  A. Handle incoming messages
            if (value?.messages && value?.contacts) {
                const message = value.messages[0];
                const contact = value.contacts[0];

                const newMsg = {
                    meta_msg_id: message.id,
                    wa_id: contact.wa_id,
                    name: contact.profile.name,
                    message: message.text.body,
                    timestamp: new Date(parseInt(message.timestamp) * 1000),
                    status: 'sent',
                };

                Message.create(newMsg)
                    .then(() => console.log(` Inserted webhook message ${message.id}`))
                    .catch(err => console.error(' Insert error:', err));
            }

            //  B. Handle status updates (read, delivered, sent)
            else if (value?.statuses) {
                const statusData = value.statuses[0];
                const messageId = statusData.meta_msg_id || statusData.id;
                const newStatus = statusData.status;

                Message.findOneAndUpdate(
                    { meta_msg_id: messageId },
                    { status: newStatus },
                    { new: true }
                )
                    .then(updated => {
                        if (updated) {
                            console.log(` Updated status for ${messageId} to ${newStatus}`);
                        } else {
                            console.log(` Message not found for status update: ${messageId}`);
                        }
                    })
                    .catch(err => console.error(' Status update error:', err));
            }

            else {
                console.warn(` No 'messages' or 'statuses' in file: ${file}`);
            }

        } catch (err) {
            console.error(` Failed to process webhook format in file: ${file}`, err.message);
        }
    }

    //  CASE 2: Flat structure - Message insert
    else if (data.type === 'message') {
        const msg = {
            meta_msg_id: data.meta_msg_id,
            wa_id: data.wa_id,
            name: data.name,
            message: data.message,
            timestamp: new Date(data.timestamp),
            status: 'sent',
        };

        Message.create(msg)
            .then(() => console.log(`✅ Inserted flat message ${msg.meta_msg_id}`))
            .catch(err => console.error(' Insert error:', err));
    }

    //  CASE 3: Flat structure - Status update
    else if (data.type === 'status') {
        Message.findOneAndUpdate(
            { meta_msg_id: data.meta_msg_id },
            { status: data.status },
            { new: true }
        )
            .then(updated => {
                if (updated) {
                    console.log(` Updated flat status of ${data.meta_msg_id} to ${data.status}`);
                } else {
                    console.log(` No message found for flat status update: ${data.meta_msg_id}`);
                }
            })
            .catch(err => console.error(' Update error:', err));
    }

    else {
        console.warn(` Unknown payload format in file: ${file}`);
    }
});

console.log(" Done processing all payloads.");
