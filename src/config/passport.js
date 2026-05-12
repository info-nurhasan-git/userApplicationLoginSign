// config/passport.js

const passport = require('passport');

const User = require('../models/user.model');

// Local Strategy
passport.use(User.createStrategy());

// Serialize User
passport.serializeUser(User.serializeUser());

// Deserialize User
passport.deserializeUser(User.deserializeUser());

// Export
module.exports = passport;