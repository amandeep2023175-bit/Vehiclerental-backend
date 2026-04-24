const mongoose = require("mongoose")

mongoose.connect("mongodb+srv://amandeep2023175_db_user:WWjNd5DIO2atkTUN@cluster0.ml9rbhx.mongodb.net/")

.then(()=>{
    console.log("DATABASE CONNECTED")
})
.catch((err)=>{
    console.log(err);
})