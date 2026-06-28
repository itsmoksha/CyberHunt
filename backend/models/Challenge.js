const mongoose = require('mongoose');

const challengeSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    level: { type: String, enum: ['Basic', 'Medium', 'Advanced'], required: true },
    category: { type: String, required: true }, // e.g., Web, Crypto, Pwn
    flag: { type: String, required: true },
    points: { type: Number, required: true },
    hints: { type: [String], default: [] },
    type: { type: String, enum: ['standard', 'terminal', 'decoding'], default: 'standard' },
    config: { type: mongoose.Schema.Types.Mixed, default: {} }
}, { timestamps: true });

module.exports = mongoose.model('Challenge', challengeSchema);
