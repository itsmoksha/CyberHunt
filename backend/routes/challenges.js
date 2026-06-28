const express = require('express');
const router = express.Router();
const Challenge = require('../models/Challenge');
const User = require('../models/User');

// Get all challenges
router.get('/', async (req, res) => {
    try {
        const challenges = await Challenge.find().select('-flag');
        res.json(challenges);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get single challenge
router.get('/:id', async (req, res) => {
    try {
        const challenge = await Challenge.findById(req.params.id).select('-flag');
        if (!challenge) return res.status(404).json({ message: 'Challenge not found' });
        res.json(challenge);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get suggestions for user
router.get('/suggestions/:userId', async (req, res) => {
    try {
        const user = await User.findById(req.params.userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        // Suggest based on level and interests (simple logic)
        const suggestions = await Challenge.find({ 
            level: user.level === 'Beginner' ? 'Basic' : user.level === 'Intermediate' ? 'Medium' : 'Advanced',
            _id: { $nin: user.completedChallenges }
        }).limit(3).select('-flag');

        res.json(suggestions);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Submit flag
router.post('/submit', async (req, res) => {
    try {
        const { userId, challengeId, flag } = req.body;
        const challenge = await Challenge.findById(challengeId);
        if (!challenge) return res.status(404).json({ message: 'Challenge not found' });

        if (challenge.flag === flag) {
            const user = await User.findById(userId);
            if (user.completedChallenges.includes(challengeId)) {
                return res.status(400).json({ message: 'Challenge already completed' });
            }

            user.completedChallenges.push(challengeId);
            user.points += challenge.points;
            await user.save();

            res.json({ message: 'Correct flag! Points awarded.', points: user.points });
        } else {
            res.status(400).json({ message: 'Incorrect flag. Try again!' });
        }
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Seed some initial challenges (Utility)
router.post('/seed', async (req, res) => {
    try {
        const initialChallenges = [
            {
                title: 'Operation: Hidden Ghost',
                description: 'An elite cyber-espionage group has left a trace on one of our decoy servers. Intelligence reports indicate they have stored a critical encryption key within a file in the user directory. Your mission is to gain access, navigate the filesystem, and retrieve this key. The security of the grid depends on your success.',
                level: 'Basic',
                category: 'Linux Basics',
                flag: 'cyberhunt{Gho5t_In_Th3_Sh3ll}',
                points: 100,
                type: 'terminal',
                hints: [
                    'Start by exploring the current directory using "ls".',
                    'Check for directories that might contain sensitive information, like "confidential" or "private".',
                    'The "cat" command is your best friend for reading file contents.'
                ],
                config: {
                    fileSystem: {
                        'home': {
                            'user': {
                                'documents': {
                                    'notes.txt': 'Nothing of interest here. Just daily logs.',
                                    'todo.list': '1. Fix the firewall\n2. Update the kernel\n3. Hide the key'
                                },
                                'confidential': {
                                    'secret.txt': 'FLAG: cyberhunt{Gho5t_In_Th3_Sh3ll}'
                                },
                                'downloads': {
                                    'update.bin': '[Binary Stream...]'
                                }
                            }
                        }
                    }
                }
            },
            {
                title: 'The Secret Transmission',
                description: 'We intercepted a message from an unknown source: "U2VjcmV0RmxhZ3tiNTRlNjRfMTVfZnVuX2IzMn0=". Can you decode it?',
                level: 'Basic',
                category: 'Cryptography',
                flag: 'SecretFlag{b64e64_15_fun_b32}',
                points: 50,
                type: 'decoding'
            },
            {
                title: 'Compliance check',
                description: 'The flag is "picoCTF{w3lc0m3_t0_th3_grid}"',
                level: 'Basic',
                category: 'General Skills',
                flag: 'picoCTF{w3lc0m3_t0_th3_grid}',
                points: 10,
                type: 'standard'
            },
            {
                title: 'The Caesar Shift',
                description: 'Decipher this message shifted by 13: cvpbPGS{p3fnl_1f_sha}',
                level: 'Medium',
                category: 'Cryptography',
                flag: 'picoCTF{c3say_1f_fun}',
                points: 100,
                type: 'standard'
            }
        ];
        await Challenge.deleteMany({}); // Clear existing to avoid duplicates during seeding
        await Challenge.insertMany(initialChallenges);
        res.json({ message: 'Challenges seeded successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
