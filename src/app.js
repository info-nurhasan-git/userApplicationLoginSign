const express = require("express");
const app = express();
const session = require('express-session');
const passport = require('passport');
const flash = require('connect-flash');

//file require
const connectDb = require("../src/db/db");
connectDb();//mongodb on
//user.route
const authRoutes = require('./routes/user.route');
//config file passport
 require('./config/passport');



// Middleware
app.use(express.urlencoded({ extended: true }));

// Static Files
app.use(express.static('public'));

// EJS
app.set('view engine', 'ejs');

// Session
app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
    })
);

// Passport Middleware
app.use(passport.initialize());
app.use(passport.session());

// Flash
app.use(flash());

// Global Variables flash
app.use((req, res, next) => {
    res.locals.success = req.flash('success');
    res.locals.error = req.flash('error');
    next();
});

// Routes
app.use('/', authRoutes);








module.exports = app;