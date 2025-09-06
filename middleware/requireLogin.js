let jwt = require("jsonwebtoken");
let User = require("../models/auth");
const { SECRETKEY } = require("../keys");
module.exports = async (req, res, next) => {
    let authorization = req.headers.authorization;
    if(!authorization){
        res.status(401).json({meg:"login first"})
    }
    let token = authorization.replace("Bearer ", "").trim();
    let decodedid  = jwt.verify(token, SECRETKEY);
    // console.log(decodedid)

    try {
        if(!decodedid){
            console.log("login two");
        }
        let appuser =  await User.findById(decodedid.id);
        req.appuser = appuser;
        // console.log(appuser);
        next();
    } catch (error) {
        console.log(error);
    }
   
}