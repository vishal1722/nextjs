import { expireTime } from "@/next.config";
import mongoose, { Schema } from "mongoose";
import uniqueValidator from "mongoose-unique-validator";


const userSchema = new mongoose.Schema({
    name :{
       type: String,
       required : [true, "name is require"],
       trim: true
    },
    email :{
        type:  String,
        required: true,
        index :  true,
        lowercase : true,
        unique : true,
        trim:true,
    },
    password : String,

    role:{
        type: String,
        default:"user",
    },
    image : String,
    resetCode:{
        data: String,
        expiresAt:{
            type:Date,
            dafault :()=> new Date(Date.now()+10*60*1000)
        }
    }
    

}, {timestamps:true})

userSchema.plugin(uniqueValidator)

export default mongoose.model.User || mongoose.model("User", userSchema)