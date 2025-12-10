const Subscriber = require('../models/Subscriber');
const sendEmail = require('../utils/sendEmail');

// @desc    Subscribe to newsletter
// @route   POST /api/subscribers
// @access  Public
const subscribe = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({ message: 'Please provide an email' });
        }

        const subscriberExists = await Subscriber.findOne({ email });

        if (subscriberExists) {
            return res.status(400).json({ message: 'Email already subscribed' });
        }

        const subscriber = await Subscriber.create({ email });

        // Send welcome email
        try {
            await sendEmail({
                email: subscriber.email,
                subject: 'Welcome to HSA Newsletter',
                message: 'Thank you for subscribing to our newsletter! You will now receive updates about school events and news.',
            });
        } catch (error) {
            console.error('Email send failed:', error);
            // Don't fail the request if email fails, just log it
        }

        res.status(201).json({ message: 'Subscription successful', subscriber });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Unsubscribe
// @route   DELETE /api/subscribers
// @access  Public
const unsubscribe = async (req, res) => {
    try {
        const { email } = req.body;

        const subscriber = await Subscriber.findOne({ email });

        if (!subscriber) {
            return res.status(404).json({ message: 'Subscriber not found' });
        }

        await subscriber.deleteOne();

        res.json({ message: 'Unsubscribed successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { subscribe, unsubscribe };
