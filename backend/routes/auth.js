const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET || 'cyberhunt_secret_key';

// Register
router.post('/register', async (req, res) => {
    try {
        const { username, password } = req.body;
        const existingUser = await User.findOne({ username });
        if (existingUser) return res.status(400).json({ message: 'User already exists' });

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ username, password: hashedPassword });
        await newUser.save();

        // Automatically log in after registration
        const token = jwt.sign({ id: newUser._id }, JWT_SECRET, { expiresIn: '1h' });
        res.status(201).json({ 
            token, 
            user: { 
                id: newUser._id, 
                username: newUser.username, 
                onboarded: newUser.onboarded,
                level: newUser.level,
                interests: newUser.interests,
                completedChallenges: newUser.completedChallenges,
                points: newUser.points
            } 
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Login
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });
        if (!user) return res.status(400).json({ message: 'User not found' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

        const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '1h' });
        res.json({ 
            token, 
            user: { 
                id: user._id, 
                username: user.username, 
                onboarded: user.onboarded,
                level: user.level,
                interests: user.interests,
                completedChallenges: user.completedChallenges,
                points: user.points
            } 
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Onboarding
router.post('/onboard', async (req, res) => {
    try {
        const { userId, interests, level } = req.body;
        const user = await User.findByIdAndUpdate(userId, { 
            interests, 
            level, 
            onboarded: true 
        }, { new: true });
        
        res.json({ message: 'Onboarding completed', user });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
