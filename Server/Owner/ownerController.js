const userModel = require("../User/userModel");
const owner = require("./ownerModel");

const bcrypt = require("bcrypt")
const roundValue = 10;

const ownerRegister = (req,res) =>{

    let validationError = [];

    if(!req.body.name){
        validationError.push("Name is required")
    }
    if(!req.body.email){
        validationError.push("email is required")
    }
    if(!req.body.password){
        validationError.push("Password is required")
    }
    if(!req.body.contact){
        validationError.push("Contact is required")
    }
    if(!req.body.address){
        validationError.push("Address is required")
    }

    if(validationError.length>0){
       return res.json({
            status:422,
            success:false,
            message:"Validation error occured",
            error:validationError
        })
    }
    else{
        userModel.findOne({email: req.body.email})

        .then((userData) => {
            if(!userData){
                let userObj = new userModel();
                userObj.name = req.body.name,
                userObj.email = req.body.email,
                userObj.password = bcrypt.hashSync(req.body.password,roundValue)
                userObj.userType = 2,

                userObj.save()

                .then((userRes) =>{
                    let ownerObj = new ownerModel();
                    ownerObj.name = req.body.name
                    
                    ownerObj.email = req.body.email
                    ownerObj.password = bcrypt.hashSync(req.body.password, roundValue)
                    ownerObj.contact = req.body.contact
                    ownerObj.address = req.body.address
                    ownerObj.userType = 2
                    ownerObj.userId = userRes._id

                    ownerObj.save()

                    .then((ownerRes) => {
                        userObj.ownerId = ownerRes._id
                        userObj.save()
                        
                        .then(()=>{
                        res.json({
                            status:200,
                            success:true,
                            message:"Owner Registered successfully",
                            data:ownerRes
                        })
                        })

                         .catch((err)=>{
                            res.json({
                                status:500,
                                success:false,
                                message:"Internal server error",
                                errors:err.message
                            })
                        })
                    })
                    .catch((err)=>{
                        res.json({
                            status:500,
                            success:false,
                            message:"Internal server error",
                            errors:err.message
                        })
                    })
                })
                .catch((err)=>{
                        res.json({
                            status:500,
                            success:false,
                            message:"Internal server error",
                            errors:err.message
                        })
                })
            }
            else{
                res.json({
                    status:422,
                    success:false,
                    message:"User Already exists",
                    data:userData
                })
            }
        })
        .catch((err)=>{
            res.json({
                status:500,
                success:false,
                message:"Internal server error",
                errors:validationError
            })
        })
    }
}

const getAll = async (req, res) => {
    const totalCount = await owner.countDocuments().exec();

    owner.find()
        .then((ownerData) => {
            res.json({
                status: 200,
                success: true,
                message: "Data loaded Successfully",
                data: ownerData
            })
        }).catch((err) => {
            res.json({
                status: 500,
                success: false,
                message: "Internal server error",
                error: err.message
            })
        })
};

const getSingle = (req, res) => {
    let validationError = [];
    if (!req.body._id) {
        validationError.push("ID is required")
    }
    if (validationError.length > 0) {
        res.json({
            status: 422,
            success: false,
            message: "Validation error occured",
            error: err.message
        })
    }
    else {
        owner.findOne({ _id: req.body._id })
            .then((ownerData) => {
                if (!ownerData) {
                    res.json({
                        status: 404,
                        success: false,
                        message: "Data not found"
                    })
                } else {
                    res.json({
                        status: 200,
                        success: true,
                        message: "Data loaded successfully",
                        data: ownerData
                    })
                }
            }).catch((err) => {
                res.json({
                    status: 500,
                    success: false,
                    message: "Internal server error",
                    error: err.message
                })
            })
    }
}

const updateData= async(req,res) =>{
    let validationError = [];
    if(!req.body._id){
        validationError.push("id is required")
    }
    if(validationError.length > 0){
        return res.json({
            status:422,
            success:false,
            message:"Validation error occured",
            error:validationError
        })
    }

    try{
        const ownerData = await owner.findOne({_id:req.body._id})
        if(!ownerData){
            return res.json({
                status:404,
                success:false,
                message:"Data not found"
            })
        }

        if(req.body.name){
            ownerData.name = req.body.name;
        }
       if(req.body.email){
            ownerData.email = req.body.email;
        }
         if(req.body.password){
            ownerData.password = req.body.password;
        }
         if(req.body.contact){
            ownerData.contact = req.body.contact;
        }
         if(req.body.address){
            ownerData.address = req.body.address;
        }

        const saveData = await ownerData.save()
        res.json({
            status:200,
            success:true,
            message:"Data updated successfully",
            data:saveData
        })
    }
    catch(err){
        res.json({
            status:500,
            success:false,
            message:"Internal server error",
            error:err.message
        })
    }
}

module.exports = {
    ownerRegister,getAll,getSingle,updateData
}