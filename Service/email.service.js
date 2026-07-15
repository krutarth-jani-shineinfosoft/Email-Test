const nodeMailer = require('nodemailer');

const sendEmail = async (to, subject, text) => {  
    const transporter = nodeMailer.createTransport({
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT,
        secure: process.env.SMTP_SECURE === "true",
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS
        }
    });

    const mailOptions = {
        from: process.env.SMTP_FROM,
        to: to,
        subject: subject,
        text: text
    };

    return await transporter.sendMail(mailOptions);
}

module.exports = { sendEmail };