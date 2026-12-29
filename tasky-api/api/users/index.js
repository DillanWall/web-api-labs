import express from 'express';
import asyncHandler from 'express-async-handler';
import User from './userModel';

const router = express.Router();

// Get all users
router.get('/', async (req, res) => {
    const users = await User.find().select('-password');
    res.status(200).json(users);
});

// Register (create) or authenticate a user
router.post('/', asyncHandler(async (req, res) => {
    if (req.query.action === 'register') {
        await User(req.body).save();
        res.status(201).json({
            code: 201,
            msg: 'Successful created new user.',
        });
    } else {
        const user = await User.findOne(req.body);
        if (!user) {
            return res.status(401).json({ code: 401, msg: 'Authentication failed' });
        }

        return res.status(200).json({
            code: 200,
            msg: 'Authentication Successful',
            token: 'TEMPORARY_TOKEN',
        });
    }
}));

export default router;
