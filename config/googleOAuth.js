const { google } = require('googleapis');

const googleClientId = process.env.GOOGLE_CLIENT_ID || process.env.CLIENT_ID;
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET || process.env.CLIENT_SECRET;
const googleRedirectUri = process.env.GOOGLE_REDIRECT_URI || 'http://localhost:3000/auth/google/callback';
const googleRefreshToken = process.env.GOOGLE_REFRESH_TOKEN || process.env.REFRESH_TOKEN || '';

const oauth2Client = new google.auth.OAuth2(
  googleClientId,
  googleClientSecret,
  googleRedirectUri
);

oauth2Client.setCredentials({
  refresh_token: googleRefreshToken
});

module.exports = {
  oauth2Client,
  getOAuthConfig: () => ({
    clientId: googleClientId,
    clientSecret: googleClientSecret,
    redirectUri: googleRedirectUri,
    refreshToken: googleRefreshToken
  })
};
