const emailService = require('../Service/email.service');

exports.sendEmail = async (req, res) => { 
    try{
        const { to, subject, text } = req.body;
        const result = await emailService.sendEmail(to, subject, text);
        res.status(200).json({ message: 'Email sent successfully', result });
    }
    catch (error) {
        console.error('Error sending email:', error);
        res.status(500).json({ message: 'Failed to send email', error: error.message });
    }
}
