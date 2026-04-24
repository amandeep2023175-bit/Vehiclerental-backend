const mongoose = require("mongoose")

const vehicleSchema = new mongoose.Schema({
    vehicleName:{type:String, default:null},
    description:{type:String,default:null},
    vehicleImage: { type: String, default: "no_image.jpg" },
    ownerId:{type:mongoose.Schema.Types.ObjectId,ref:"Owners", default:null},
    categoryId:{type:mongoose.Schema.Types.ObjectId,ref:"Categories", default:null},
    make:{type:String, default:null},
    model:{type:String, default:null},
    year:{type:String, default:null},
    plateNumber:{type:String, default:null},
    fuelType:{type:String, default:null},
    mileage:{type:String, default:null},
    pricePerDay:{type:String, default:null},
    status:{type:String, default:"Active"},
    createdAt:{type:Date, default:Date.now()},
})

module.exports = new mongoose.model("Vehicles", vehicleSchema);