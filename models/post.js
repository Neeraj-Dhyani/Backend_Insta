let mongoose = require("mongoose");

let{ObjectId} = mongoose.Schema.Types;

let postSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true   
    },
    body:{
        type:String,
        required:true   
    },
    photo:{
        type:String
    },
    like:[{
        type:String,
        ref:"User"
    }],
    comments:[{
        text:{
            type:String,
            required:true
        },
        commentby:{
            type:String,
            ref:"User"
        }
    }],
    postedby:{
        type:ObjectId,
        ref:"User"
    }
})

module.exports = mongoose.model("Post", postSchema)