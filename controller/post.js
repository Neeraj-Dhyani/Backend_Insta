let express = require("express");
let routes = express.Router();
let Post = require("../models/post");
const requireLogin = require("../middleware/requireLogin");

routes.post("/userPost", requireLogin, async(req, res)=>{
    let {title, body, pic} = req.body
    if(!title|| !body ||!pic){
       res.status(400).json({mag:"fill all  field"})
    } 

    try{
        let newpost = new Post({
            title,
            body,
            photo:pic,
            postedby:req.appuser
        })
        let postdata =  await newpost.save();
        res.status(201).json({mag:"post successfully!",
            user:{postdata}
        })
    }catch(err){
        console.log(err);
    }
})

routes.get("/getallPost", requireLogin,async(req, res)=>{
    let allposts = await Post.find();
    res.status(200).json({"post":allposts})

})

routes.put("/like/:id", requireLogin, async(req, res)=>{
    let post_id = req.params.id;
    try{
        let postuser = await Post.findByIdAndUpdate(post_id, {$push:{like:req.appuser.email}}, {new:true}
        );
        res.status(200).json({"post":postuser})
    }catch(err){
        console.log(err)
    }
})
routes.put("/comment/:id",requireLogin, async(req, res)=>{
    let post_id = req.params.id;
    let {text} = req.body;
    let commentuser = {text, commentby:req.appuser.email};
    try{
        let postuser = await Post.findByIdAndUpdate(post_id, {$push:{comments:commentuser}}, {new:true});
        res.status(200).json({user:postuser});
    }catch(err){
        console.log(err);
    }
} )
module.exports = routes;