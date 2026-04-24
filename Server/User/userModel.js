const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name:{type:String, default:null},
    email:{type:String,default:null},
    password:{type:String,default:null},
    userType:{type:Number,default:3},
    customerId:{type:mongoose.Schema.Types.ObjectId,ref:"Customers",default:null},
    ownerId:{type:mongoose.Schema.Types.ObjectId,ref:"Owners",default:null},
    status:{type:String, default:"Unblock"},
    createdAt:{type:Date, default:Date.now()},
})


module.exports =  new mongoose.model("Users", userSchema);