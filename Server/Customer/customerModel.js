const mongoose = require("mongoose")

const customerSchema = new mongoose.Schema({
    name:{type:String, default:null},
    email:{type:String,default:null},
    password:{type:String,default:null},
    contact:{type:String,default:null},
    address:{type:String,default:null},
    userType:{type:Number,default:3},
    userId:{type:mongoose.Schema.Types.ObjectId,ref:"Users",default:null},
    status:{type:String, default:"Unblock"},
    createdAt:{type:Date, default:Date.now()},
})


module.exports =  new mongoose.model("Customers", customerSchema);
