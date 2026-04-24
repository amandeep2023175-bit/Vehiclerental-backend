const booking = require("./bookingModel")

const add = async (req, res) => {
    let validationError = [];

    if (!req.body.ownerId) {
        validationError.push("Owner ID is required")
    }
    if (!req.body.vehicleId) {
        validationError.push("Vehicle ID is required")
    }
    if (!req.body.customerId) {
        validationError.push("Customer ID is required")
    }
    if (!req.body.startDate) {
        validationError.push("Start date is required")
    }
    if (!req.body.endDate) {
        validationError.push("End date is required")
    }
    if (validationError.length > 0) {
        return res.json({
            status: 422,
            success: false,
            message: "Validation error occured",
            error: validationError
        })
    }


    try {
       
        let bookingObj = new booking()

        bookingObj.ownerId = req.body.ownerId
        bookingObj.vehicleId = req.body.vehicleId
        bookingObj.customerId = req.body.customerId
        bookingObj.startDate = req.body.startDate
        bookingObj.endDate = req.body.endDate

        const saveBooking = bookingObj.save()

        res.json({
            status: 200,
            success: true,
            message: "Data added successfully",
            data: saveBooking
        })
    } catch (err) {
        res.json({
            status: 500,
            success: false,
            message: "Internal server error",
            error: err.message
        })
    }
}


const getAll = async (req,res) => {

    const totalCount = await booking.countDocuments().exec();

    booking.find(req.body).populate("ownerId").populate("vehicleId").populate("customerId")
    .then((bookingData) => {
        res.json({
            status:200,
            success:true,
            message:"Data loaded successfully",
            data:bookingData
        })
    })
    .catch((err) =>{
        res.json({
            status:500,
            success:false,
            message:"Internal server error",
            error:err.message
        })
    })
}

const getSingle = (req,res) => {
    let validationError = [];
        if(!req.body.customerId){
            validationError.push("Customer Id is required")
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
    
            booking.findOne({customerId:req.body.customerId})
            .then((bookingData) => {
                if(!bookingData){
                    res.json({
                        status:404,
                        success:false,
                        message:"Data not found"
                    })
                }
                else{
                    res.json({
                        status:200,
                        success:true,
                        message:"Data loaded successfully",
                        data:bookingData
                    })
                }
            }) .catch((err) => {
                res.json({
                    status:500,
                    success:false,
                    message:"Internal server error",
                    error:err.message
                })
            })
        }
}

const deleteData = (req,res) => {

    let validationError = [];
        if(!req.body.customerId){
            validationError.push("Customer Id is required")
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
            booking.findOne({customerId:req.body.customerId})
            .then((bookingData) => {
                if(!bookingData){
                    res.json({
                        status:422,
                        success:false,
                        message:"Data not found",
                    })
                }
                else{
                    bookingData.deleteOne({customerId:req.body.customerId})
                    .then(() => {
                        res.json({
                            status:200,
                            success:true,
                            message:"Data deleted successfully",
                            data:bookingData
                        })
                    })
                    .catch((err) => {
                        res.json({
                        status:500,
                        success:false,
                        message:"Internal server error",
                        error:err.message
                        })
                    })
                }
            })
            .catch((err) => {
                res.json({
                    status:500,
                    success:false,
                    message:"Internal server error",
                    error:err.message
                })
            })
        }
}
const updateStatus = async (req,res) => {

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
        const bookingData = await booking.findOne({_id:req.body._id})

        if(!bookingData){
            return res.json({
                status:404,
                success:false,
                message:"Data not found",
            });
        }
        if(req.body.status){
            bookingData.status = req.body.status;
        }

        const saveData = await bookingData.save();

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
    add,
    getAll,
    getSingle,
    deleteData,
    updateStatus
}
