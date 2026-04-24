const user = require("./userModel")
const customer = require("../Customer/customerModel")
const bcrypt = require("bcrypt")
const privateKey = "myproject123"
const jwt = require("jsonwebtoken")

const login = (req, res) => {

    let validationError = [];

    if (!req.body.email) {
        validationError.push("email is required")
    }
    if (!req.body.password) {
        validationError.push("password is required")
    }
    if (validationError.length > 0) {
        res.json({
            status: 422,
            success: false,
            message: "Validation error occured",
            error: validationError
        })
    }
    else {
        user.findOne({ email: req.body.email })
            .then((userData) => {
                if (!userData) {
                    res.json({
                        status: 422,
                        success: false,
                        message: "email not matched"
                    })
                }
                else {
                    bcrypt.compare(req.body.password, userData.password, function (err, result) {
                        if (result) {
                            var payload = { 
                                name: userData.name,
                                email: userData.email,
                                userType: userData.userType,
                                userId: userData._id
                            }

                            var token = jwt.sign(payload, privateKey)
                            res.json({
                                status: 200,
                                success: true,
                                message: "Login successfully",
                                token: token,
                                data: userData
                            })
                        }
                        else {
                            res.json({
                                status: 422,
                                success: false,
                                maessage: "Invalid password"
                            })
                        }

                    })
                }
            })
            .catch((err) => {
                res.json({
                    status: 500,
                    success: false,
                    message: "Interval server error",
                    error: err.message
                })
            })
    }
}

const userStatus = async (req,res) => {

    let validationError = [];

    if(!req.body._id){
        validationError.push("_id is required")
    }
    if(validationError.length>0){
        return res.json({
            status:422,
            success:false,
            message:"Validation error occurred",
            error:validationError
        })
    }

    try{
        const userData = await user.findOne({_id:req.body._id})

        if(!userData){
            return res.json({
                status:404,
                success:false,
                message:"Data not found",
            });
        }
        if(req.body.status){
            userData.status = req.body.status;
        }

        const saveData = await userData.save();

        res.json({
            status:200,
            success:true,
            message:"Status updated successfully",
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
    login,
    userStatus
}