const Customer = require("./customerModel");
const User = require("../User/userModel");
const bcrypt = require("bcrypt");
const roundValue = 10;

const register = (req, res) => {
    let validationError = [];

    if (!req.body.name) {
        validationError.push("Name is required");
    }

    if (!req.body.email) {
        validationError.push("Email is required");
    }

    if (!req.body.password) {
        validationError.push("Password is required");
    }
    if (!req.body.contact) {
        validationError.push("Contact is required");
    }
    if (!req.body.address) {
        validationError.push("Address is required");
    }

    if (validationError.length > 0) {
        return res.json({
            status: 422,
            success: false,
            message: "Validation error occured",
            error: validationError
        });
    }

    User.findOne({ email: req.body.email })
        .then((userData) => {
            if (userData) {
                return res.json({
                    status: 422,
                    success: false,
                    message: "User Already exists",
                    data: userData
                });
            }

            let userObj = new User({
                name: req.body.name,
                email: req.body.email,
                password: bcrypt.hashSync(req.body.password, roundValue),
                userType: 3
            });

            userObj.save()
                .then((userRes) => {
                    let custObj = new Customer({
                        name: req.body.name,
                        email: req.body.email,
                        password: req.body.password,
                        contact: req.body.contact,
                        address: req.body.address,
                        userType: 3,
                        userId: userRes._id
                    });

                    custObj.save()
                        .then((custRes) => {
                            userObj.customerId = custRes._id;
                            userObj.save()
                                .then(() => {
                                    res.json({
                                        status: 200,
                                        success: true,
                                        message: "User Registered successfully",
                                        data: custRes
                                    });
                                });
                        });
                })
                .catch(err => {
                    res.json({
                        status: 500,
                        success: false,
                        message: "Internal server error",
                        error: err.message
                    });
                });

        })
        .catch(err => {
            res.json({
                status: 500,
                success: false,
                message: "Internal server error",
                error: err.message
            });
        });
};


const getAll = async (req, res) => {
    const totalCount = await Customer.countDocuments().exec();

    Customer.find()
        .then((CustomerData) => {
            res.json({
                status: 200,
                success: true,
                message: "Data loaded Successfully",
                data: CustomerData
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
        Customer.findOne({ _id: req.body._id })
            .then((CustomerData) => {
                if (!CustomerData) {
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
                        data: CustomerData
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


const deleteData = (req, res) => {
    let validationError = [];
    if (!req.body._id) {
        validationError.push("ID is required")
    }
    if (validationError.length > 0) {
        res.json({
            status: 422,
            success: false,
            message: "Validation error occurred",
            error: validationError
        })
    }
    else {
        Customer.findOne({ _id: req.body._id })
            .then((CustomerData) => {
                if (!CustomerData) {
                    res.json({
                        status: 404,
                        success: false,
                        message: "Data not found"
                    })
                }
                else {
                    Customer.deleteOne({ _id: req.body._id })
                        .then(() => {
                            res.json({
                                status: 200,
                                success: true,
                                message: "Data deleted successfully",
                                data: CustomerData
                            })
                        })
                        .catch((err) => {
                            res.json({
                                status: 500,
                                success: false,
                                message: "Internal server error",
                                error: err.message
                            })
                        })
                }
            })
            .catch((err) => {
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
        const customerData = await Customer.findOne({_id:req.body._id})
        if(!customerData){
            return res.json({
                status:404,
                success:false,
                message:"Data not found"
            })
        }

        if(req.body.name){
            customerData.name = req.body.name;
        }
       if(req.body.email){
            customerData.email = req.body.email;
        }
         if(req.body.password){
            customerData.password = req.body.password;
        }
         if(req.body.contact){
            customerData.contact = req.body.contact;
        }
         if(req.body.address){
            customerData.address = req.body.address;
        }

        const saveData = await customerData.save()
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
    register,
    getAll,
    getSingle,
    deleteData,
    updateData
};
