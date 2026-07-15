require("dotenv").config();
const express=require('express');
const app=express();
const emailController=require('./Controller/email.controller');

app.use(express.json());
app.get('/',(req,res)=>{
    res.send('Hello World');
});

app.post("/",emailController.sendEmail);

require("dotenv").config();
const express=require('express');
const app=express();
const emailController=require('./Controller/email.controller');

app.use(express.json());
app.get('/',(req,res)=>{
    res.send('Hello World');
});

app.post("/",emailController.sendEmail);

const PORT = process.env.PORT || 3000;
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
}
);