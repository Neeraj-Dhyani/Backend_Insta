const express = require("express");
const app = express();
const jwt = require("jsonwebtoken");
const { default: mongoose } = require("mongoose");
const { MONGODB } = require("./keys");
let PORT = process.env.PORT||3000

app.use(express.json());
app.use(express.urlencoded({extended:true}))

mongoose.connect(MONGODB).then(()=>{
    console.log("Data Base connect successfully!")
}).catch((err)=>{
    console.log("somthing went wrong", err)
})
    
app.use(require("./controller/auth"))
app.use(require("./controller/post"))
app.listen(PORT, ()=>{
    console.log(`server running on http://localhost:${PORT}`)
})