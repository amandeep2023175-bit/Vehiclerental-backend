const mongoose = require("mongoose")

const ownerSchema = new mongoose.Schema({
    name:{type:String, default:null},
    email:{type:String,default:null},
    password:{type:String,default:null},
    contact:{type:String,default:null},
    address:{type:String,default:null},
    userId:{type:mongoose.Schema.Types.ObjectId,ref:"Owners",default:null},
    userType:{type:Number,default:2},
    status:{type:String, default:"Unblock"},
    createdAt:{type:Date, default:Date.now()}
})


module.exports =  new mongoose.model("Owners", ownerSchema);
