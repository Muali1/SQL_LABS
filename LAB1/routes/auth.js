const express = require('express');
const router = express.Router();
const connection = require('../db');

router.get('/login', (req, res) => {
    res.render('login', { error: null });
});

router.post('/login', (req, res) => {
    const { username, password } = req.body;
    
    if (username !== 'root') {
        return res.render('login', { error: 'Only root user is allowed' });
    }
    
    if (username === 'root') {
        req.session.isAuthenticated = true;
        req.session.username = username;
        res.redirect('/dashboard');
    } else {
        res.render('login', { error: 'Invalid credentials' });
    }
});

router.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/auth/login');
});

module.exports = router;
