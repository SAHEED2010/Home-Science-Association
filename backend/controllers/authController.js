const User = require('../models/User');
const jwt = require('jsonwebtoken');
const sendEmail = require('../utils/sendEmail');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
    const { email, password, branch } = req.body;

    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
        // Check branch if provided (optional or mandatory based on requirement)
        if (branch && user.branch !== branch) {
            return res.status(401).json({ message: 'Invalid branch for this user' });
        }

        // Send login alert
        try {
            await sendEmail({
                email: user.email,
                subject: 'New Login Detected',
                message: `Hello ${user.name},\n\nA new login was detected on your account.\n\nIf this was you, you can ignore this email.`,
            });
        } catch (error) {
            console.error('Login alert email failed:', error);
        }

        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            branch: user.branch,
            token: generateToken(user._id),
        });
    } else {
        res.status(401).json({ message: 'Invalid email or password' });
    }
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public (or Admin only)
const registerUser = async (req, res) => {
    const { name, email, role, branch, phone, paymentStatus } = req.body;
    const generatePassword = require('../utils/generatePassword');

    const userExists = await User.findOne({ email });

    if (userExists) {
        return res.status(400).json({ message: 'User already exists' });
    }

    // Generate a random password
    const generatedPassword = generatePassword();

    const user = await User.create({
        name,
        email,
        password: generatedPassword, // Will be hashed by User model pre-save hook
        role,
        branch,
    });

    if (user) {
        // Send welcome email with login credentials
        try {
            await sendEmail({
                email: user.email,
                subject: 'Welcome to HSA Portal - Your Login Credentials',
                message: `Hello ${user.name},\n\nWelcome to Home Science Association Primary School Portal!\n\nYour account has been successfully created and payment has been confirmed.\n\nHere are your login credentials:\n━━━━━━━━━━━━━━━━━━━━━━━━━━\nEmail: ${user.email}\nPassword: ${generatedPassword}\n━━━━━━━━━━━━━━━━━━━━━━━━━━\n\nPlease keep this information secure and do not share it with anyone.\n\nYou can now log in to your account at: ${process.env.FRONTEND_URL || 'http://localhost:3000'}/login\n\nFor security reasons, we recommend changing your password after your first login.\n\nIf you have any questions or need assistance, please contact our support team.\n\nBest regards,\nHSA Portal Team`,
            });
        } catch (error) {
            console.error('Welcome email failed:', error);
            // Continue even if email fails
        }

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            branch: user.branch,
            message: 'Registration successful. Login credentials have been sent to your email.',
        });
    } else {
        res.status(400).json({ message: 'Invalid user data' });
    }
};

// @desc    Forgot password - Send reset token
// @route   POST /api/auth/forgot-password
// @access  Public
const forgotPassword = async (req, res) => {
    const { email } = req.body;

    try {
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: 'No account found with this email address' });
        }

        // Generate a 6-digit random token
        const resetToken = Math.floor(100000 + Math.random() * 900000).toString();

        // Hash the token before saving to database
        const crypto = require('crypto');
        const hashedToken = crypto.createHash('sha256').update(resetToken).digest('hex');

        // Save hashed token and expiration (10 minutes from now)
        user.resetPasswordToken = hashedToken;
        user.resetPasswordExpire = Date.now() + 10 * 60 * 1000; // 10 minutes
        await user.save();

        // Send email with the token
        try {
            await sendEmail({
                email: user.email,
                subject: 'Password Reset Request - HSA Portal',
                message: `Hello ${user.name},\n\nYou requested to reset your password.\n\nYour password reset token is:\n━━━━━━━━━━━━━━━━━━━━━━━━━━\n${resetToken}\n━━━━━━━━━━━━━━━━━━━━━━━━━━\n\nThis token will expire in 10 minutes.\n\nIf you did not request this, please ignore this email and your password will remain unchanged.\n\nBest regards,\nHSA Portal Team`,
            });

            res.json({
                message: 'Password reset token has been sent to your email',
                email: user.email
            });
        } catch (error) {
            // If email fails, remove token from database
            user.resetPasswordToken = undefined;
            user.resetPasswordExpire = undefined;
            await user.save();

            console.error('Password reset email failed:', error);
            return res.status(500).json({ message: 'Email could not be sent. Please try again later.' });
        }
    } catch (error) {
        console.error('Forgot password error:', error);
        res.status(500).json({ message: 'Server error. Please try again later.' });
    }
};

// @desc    Verify reset token
// @route   POST /api/auth/verify-reset-token
// @access  Public
const verifyResetToken = async (req, res) => {
    const { email, token } = req.body;

    try {
        // Hash the provided token
        const crypto = require('crypto');
        const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

        // Find user with matching token and valid expiration
        const user = await User.findOne({
            email,
            resetPasswordToken: hashedToken,
            resetPasswordExpire: { $gt: Date.now() },
        });

        if (!user) {
            return res.status(400).json({ message: 'Invalid or expired token' });
        }

        res.json({
            message: 'Token verified successfully',
            verified: true
        });
    } catch (error) {
        console.error('Verify token error:', error);
        res.status(500).json({ message: 'Server error. Please try again later.' });
    }
};

// @desc    Reset password
// @route   POST /api/auth/reset-password
// @access  Public
const resetPassword = async (req, res) => {
    const { email, token, newPassword } = req.body;

    try {
        // Hash the provided token
        const crypto = require('crypto');
        const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

        // Find user with matching token and valid expiration
        const user = await User.findOne({
            email,
            resetPasswordToken: hashedToken,
            resetPasswordExpire: { $gt: Date.now() },
        });

        if (!user) {
            return res.status(400).json({ message: 'Invalid or expired token' });
        }

        // Update password (will be hashed by pre-save hook)
        user.password = newPassword;
        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;
        await user.save();

        // Send confirmation email
        try {
            await sendEmail({
                email: user.email,
                subject: 'Password Reset Successful - HSA Portal',
                message: `Hello ${user.name},\n\nYour password has been successfully reset.\n\nIf you did not make this change, please contact support immediately.\n\nBest regards,\nHSA Portal Team`,
            });
        } catch (error) {
            console.error('Password reset confirmation email failed:', error);
            // Continue even if email fails
        }

        res.json({
            message: 'Password has been reset successfully. You can now login with your new password.'
        });
    } catch (error) {
        console.error('Reset password error:', error);
        res.status(500).json({ message: 'Server error. Please try again later.' });
    }
};

module.exports = { loginUser, registerUser, forgotPassword, verifyResetToken, resetPassword };

