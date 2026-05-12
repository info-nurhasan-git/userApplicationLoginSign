const express = require('express');
const passport = require('passport');

const User = require('../models/user.model');

const router = express.Router();

// Home
router.get('/', (req, res) => {
    res.redirect('/login');
});

// Signup Page
router.get('/signup', (req, res) => {
    res.render('signup.ejs');
});

// Signup Logic
router.post('/signup', async (req, res) => {
    try {
        const user = new User({
            username: req.body.username,
            email: req.body.email,
        });

        await User.register(user, req.body.password);

        req.flash('success', 'Signup Successful');

        res.redirect('/login');
    } catch (error) {
        req.flash('error', error.message);

        res.redirect('/signup');
    }
});

// Login Page
router.get('/login', (req, res) => {
    res.render('login');
});

// Login Logic
router.post(
    '/login',

    passport.authenticate('local', {
        successRedirect: '/dashboard',
        failureRedirect: '/login',
        failureFlash: true,
        successFlash: 'Login Successful',
    })
);

// Dashboard
router.get('/dashboard', isLoggedIn, (req, res) => {
    res.render('dashboard', {
        user: req.user,
    });
});

// Logout
router.get('/logout', (req, res) => {
    req.logout(() => {
        req.flash('success', 'Logged Out Successfully');

        res.redirect('/login');
    });
});

// Middleware
function isLoggedIn(req, res, next) {
    if (req.isAuthenticated()) {
        return next();
    }

    req.flash('error', 'Please Login First');

    res.redirect('/login');
}

module.exports = router;