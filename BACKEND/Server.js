const express  = require("express");
const bcrypt = require('bcrypt');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const  fs  = require('fs');
// const { log } = require("console");
require('dotenv').config();

const {Connection} = require('./config/Db');
const { SignupModel } = require("./model/signup.module");
const{Authentication} = require("./middleware/Authentication")
const {notesRoutes} = require("./routes/Notes.routes")


const app = express();

app.use(express.json());

app.get("/" ,(req,res) => {
    res.send('welcome.....to page')
})


app.post("/signup", async (req,res) => {
    const {email ,pass ,name} = req.body;

    const Userpresent = await SignupModel.findOne({email});
    if(Userpresent){
        res.status(400).json("user is already sign up",)
    }

    try {
        bcrypt.hash(pass,5,async(err,deff_pass) => {
            const user = new SignupModel({
                email,
                pass: deff_pass,
                name
            });
            await user.save();
            return res.status(201).json({success:true, message:"signup successgull"})
        })
    } catch (error) {
        console.log("error");
        
        res.send('something went wrong! please try again leater...');
        
    }
    
})




app.post("/login", async(req,res) => {
    const{email,pass} = req.body;

    try {
       const checkuser = await SignupModel.find({email});

       if(checkuser.length > 0){
        const harshPass = checkuser[0].pass;
        bcrypt.compare(pass,harshPass, (err,result) => {
            if(result){
                const token = jwt.sign({userId: checkuser[0].id},process.env.SECRET_KEY);
                 res.send({ msg: 'login Succesfull...', token: token });
            }else{
                res.status(404).send(`login Unsuccesfull password ${err}...`);
            }
        })
       }
       else {
            res.send('login Unsuccesfull please signup first.....');
        }
    } catch (error) {
        
         res.send('something went wrong', error);
    }
})

app.use(Authentication);
app.use("/notes", notesRoutes);


app.listen(process.env.Port, async ()=> {
    try {
        await Connection;
        console.log(`connection db succecsful`);
        
    } catch (error) {
        console.log(`connection db failed`);
        console.log(`error`);
        
    }
    console.log(`your port is runnying on ${process.env.Port}`);
    
})




// {
//   "title": "demon slayer",
//   "note":"tanjiro",
//   "category": ["kanchachiro", "danciro"]
// }
 

// {
//   "name": "rohangawade",
//   "email":"rohangawade27272@gmail.com",
//   "pass": "rngfires"
// }