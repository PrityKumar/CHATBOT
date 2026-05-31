import { text } from "express";
import mongoose from "mongoose";
const userSchema=new mongoose.Schema({
    sender:{
        type:String,
        required:true,
        enum:["user"]
    },
    text: {
        text:String,
    required:true
    },
    timestamp:{
        type:Date,
        default:Date.now
    }

})

const User=mongoose.model("User",userSchema)
export default User;