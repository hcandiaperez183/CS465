const mongoose = require('mongoose');
const passport = require('passport');
require('../models/user');
const User = mongoose.model('users');

// POST /api/register
const register = async (req, res) => {
    if (!req.body.name || !req.body.email || !req.body.password) {
        return res.status(400).json({ message: 'All fields required' });
    }
    const user = new User({ name: req.body.name, email: req.body.email });
    user.setPassword(req.body.password);
    try {
        await user.save();
        return res.status(200).json({ token: user.generateJWT() });
    } catch (err) {
        return res.status(400).json({ message: err.message });
    }
};

// POST /api/login
const login = (req, res) => {
    if (!req.body.email || !req.body.password) {
        return res.status(400).json({ message: 'All fields required' });
    }
    passport.authenticate('local', { session: false }, (err, user, info) => {
        if (err) return res.status(500).json({ message: err.message });
        if (!user) return res.status(401).json(info);
        return res.status(200).json({ token: user.generateJWT() });
    })(req, res);
};

module.exports = { register, login };