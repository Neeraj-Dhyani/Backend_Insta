let mongoose = require("mongoose");

let {ObjectId} = mongoose.Schema.Types

let userSChema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    pic:{
        type:String,
        default:""
    },
    password:{
        type:String,
        required:true
    },
    follower:[{
        type:ObjectId,
        ref:"User"
    }],
    following:[{
        type:ObjectId,
        ref:"User"
    }]
},{
    collection: "user_data",
    timestamps: true
})

module.exports = mongoose.model("User", userSChema);