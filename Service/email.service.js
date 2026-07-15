const { google } = require('googleapis');
const { oauth2Client, getOAuthConfig } = require('../config/googleOAuth');

const getRawMessage = (from, to, subject, text) => {
    const headers = [
        'Content-Type: text/plain; charset="UTF-8"',
        'MIME-Version: 1.0',
        `To: ${to}`,
        `From: ${from}`,
        `Subject: ${subject}`,
        '',
        text || ''
    ];

    return Buffer.from(headers.join('\r\n')).toString('base64url');
};

const sendEmail = async (to, subject, text) => {
    try {
        const { refreshToken } = getOAuthConfig();

        if (!to || !subject || !text) {
            throw new Error('Missing required email fields: to, subject, and text are required.');
        }

        if (!refreshToken) {
            throw new Error('Missing GOOGLE_REFRESH_TOKEN. Generate a Gmail OAuth refresh token and set it in the environment before sending mail.');
        }

        const gmail = google.gmail({ version: 'v1', auth: oauth2Client });

        await oauth2Client.getAccessToken();

        const raw = getRawMessage(
            process.env.EMAIL_FROM || process.env.SMTP_FROM || 'me',
            to,
            subject,
            text
        );

        const response = await gmail.users.messages.send({
            userId: 'me',
            requestBody: {
                raw
            }
        });

        return response.data;
    } catch (error) {
        const detail = error?.response?.data?.error?.message || error?.message || 'Failed to send email using Gmail API.';
        throw new Error(`Gmail API send failed: ${detail}`);
    }
};

module.exports = { sendEmail };