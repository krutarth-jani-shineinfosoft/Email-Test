const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const app = express();
const emailController = require('./Controller/email.controller');

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello World');
});

app.post('/', emailController.sendEmail);

app.get("/auth/google/callback", async (req, res) => {

    const code = req.query.code;

    console.log(code);

});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});