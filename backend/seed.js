require('dotenv').config();
const mongoose = require('mongoose');
const Challenge = require('./models/Challenge');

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

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ Connected to MongoDB to seed data.');

        await Challenge.deleteMany({});
        console.log('🗑️  Cleared existing challenges.');

        await Challenge.insertMany(initialChallenges);
        console.log('🚀 Successfully seeded 4 challenges into the database.');

        mongoose.connection.close();
    } catch (err) {
        console.error('❌ Seeding Error:', err.message);
        process.exit(1);
    }
};

seedDB();
