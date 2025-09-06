let express = require("express");
let routes = express.Router();
let User = require("../models/auth");
let bcrypt = require("bcrypt");
let jwt = require("jsonwebtoken");
const { SECRETKEY } = require("../keys");
const requireLogin = require("../middleware/requireLogin");

routes.post("/signup",async (req, res)=>{
    let {name, email, password} = req.body;
    if(!name||!email||!password){
        res.status(422).json({mes:"pleas fill all fields!"})
    }
    try{
        let exitingUser = User.findOne({email:email});
        if(exitingUser){
            res.status(409).json({meg:"User exited make diffrent User id!"})
        }
        let hashpassowed = await bcrypt.hash(password, 12);
        let newUser = new User({
                name,
                email,
                password: hashpassowed
            })
        await newUser.save();
        res.status(200).json({meg:"data save successfully"})
    }catch(err){
        console.log(err);
    }
})
routes.post("/signin", async (req, res)=>{
    let {email, password} = req.body;
    if(!email||!password){
        res.status(422).json({mes:"pleas fill all fields!"})
    }

   try{
    let userexiting =  await User.findOne({email:email});
    if(!userexiting){
        res.status(400).json({meg:"user not vailid"})
    }
    let passworduser = await bcrypt.compare(password, userexiting.password);
    // console.log(passworduser)
    if(passworduser){
        // res.status(200).json({"user":userexiting})
        let token = jwt.sign({id:userexiting._id},SECRETKEY)
        res.status(200).json({"user":token});
    }else{
        return res.status(405).json({meg:"invailid user and password"})
    }
   }catch(err){
    console.log(err);
   }
})
routes.get("/protected",requireLogin, (req, res)=>{
    
})  
routes.put("/following/:id", requireLogin, async(req, res)=>{
    let userid = req.params.id;
    let followinguser = req.appuser._id  
    try{
        let appuser = await User.findByIdAndUpdate(userid, {$addToSet:{follower:followinguser}}, {new:true})
        res.status(200).json({"user":appuser})
        await User.findByIdAndUpdate(followinguser, {$addToSet:{following:userid}}, {new:true})
    }catch(err){
        console.log(err)
    }
})
module.exports = routes;