require("dotenv").config();
const express=require('express');
const app=express();
const emailController=require('./Controller/email.controller');

app.use(express.json());
app.get('/',(req,res)=>{
    res.send('Hello World');
});

app.post("/",emailController.sendEmail);


app.listen(3000,()=>{
    console.log('Server is running on port 3000');
}
);