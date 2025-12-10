const sendEmail = require('../utils/sendEmail');

// @desc    Send announcement via email
// @route   POST /api/announcements/send
// @access  Private/Admin
const sendAnnouncementEmail = async (req, res) => {
    try {
        const { title, content, recipients } = req.body;

        // Send email to each recipient
        for (const recipient of recipients) {
            await sendEmail({
                email: recipient.email,
                subject: `HSA Announcement: ${title}`,
                message: `
                    <h2>${title}</h2>
                    <p>${content}</p>
                    <br>
                    <p>Best regards,<br>Home Science Association</p>
                `
            });
        }

        res.json({ message: 'Announcement sent successfully', count: recipients.length });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { sendAnnouncementEmail };
