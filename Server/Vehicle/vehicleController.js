const vehicle = require("./vehicleModel")
const { uploadImg } = require('../../cloudinaryConfig');
const add = async (req, res) => {

    let validationError = [];

    if (!req.body.vehicleName) {
        validationError.push("Vehicle name is required");
    }
    if(!req.body.description){
        validationError.push("Description is required")
    }
    if (!req.body.plateNumber) {
        validationError.push("Plate number is required");
    }
    if (!req.body.ownerId) {
        validationError.push("Owner Id is required");
    }
    if (!req.body.categoryId) {
        validationError.push("Category Id is required");
    }
    if (!req.body.model) {
        validationError.push("Model is required");
    }
    if (!req.body.make) {
        validationError.push("Make is required");
    }
    if (!req.body.year) {
        validationError.push("Year is required");
    }
    if (!req.body.fuelType) {
        validationError.push("Fuel type is required");
    }
    if (!req.body.mileage) {
        validationError.push("Mileage is required");
    }
    if (!req.body.pricePerDay) {
        validationError.push("Price per day is required")
    }
    if (!req.file) {
        validationError.push("Image is required");
    }

    if (validationError.length > 0) {
      return res.json({
            status: 422,
            success: false,
            message: "Validation error occured",
            error: validationError
        })
    }

    let image = "Attachment not available";
    if (req.file) {
        try {
            const imageUrl = await uploadImg(req.file.buffer, `vehiclerental/${Date.now()}`);
            image = imageUrl;
        } catch (err) {
            console.error("Cloudinary upload error:", err);
            return res.status(500).json({
                success: false,
                status: 500,
                message: "Image upload failed",
                error: err.message || err
            });
        }
    }

    try {
        const vehicleObj = new vehicle({
            vehicleName: req.body.vehicleName,
            vehicleImage: image,
            description:req.body.description,
            plateNumber: req.body.plateNumber,
            ownerId: req.body.ownerId,
            model: req.body.model,
            categoryId: req.body.categoryId,
            make: req.body.make,
            year: req.body.year,
            fuelType: req.body.fuelType,
            mileage: req.body.mileage,
            pricePerDay: req.body.pricePerDay
        })

        const savedVehicle = await vehicleObj.save()

        res.json({
            status: 200,
            success: true,
            message: "Data added successfully",
            data: savedVehicle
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

const getAll = async (req, res) => {

    const totalCount = await vehicle.countDocuments().exec();

    vehicle.find(req.body).populate("categoryId")

        .then((vehicleData) => {
            res.json({
                status: 200,
                success: true,
                message: "Data loaded successfully",
                data: vehicleData
            })
        }).catch((err) => {
            res.json({
                status: 500,
                success: false,
                message: "Internal server error",
                error: err.message
            })
        })
}

const getSingle = (req, res) => {

    let validationError = [];
    if (!req.body._id) {
        validationError.push("Id is required")
    }

    if (validationError.length > 0) {
        return res.json({
            status: 422,
            success: false,
            message: "Validation error occured",
            error: validationError
        })
    }
    else {

        vehicle.findOne({ _id: req.body._id })
            .then((vehicleData) => {
                if (!vehicleData) {
                    res.json({
                        status: 404,
                        success: false,
                        message: "Data not found"
                    })
                }
                else {
                    res.json({
                        status: 200,
                        success: true,
                        message: "Data loaded successfully",
                        data: vehicleData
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
        validationError.push("Id is required")
    }
    if (validationError.length > 0) {
        return res.json({
            status: 422,
            success: false,
            message: "Validation error occured",
            error: validationError
        })
    }
    else {
        vehicle.findOne({ _id: req.body._id })
            .then((vehicleData) => {
                if (!vehicleData) {
                  return res.json({
                        status: 422,
                        success: false,
                        message: "Data not found",
                    })
                }
                else {
                    vehicle.deleteOne({ _id: req.body._id })
                        .then(() => {
                            res.json({
                                status: 200,
                                success: true,
                                message: "Data deleted successfully",
                                data: vehicleData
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

const updateData = async (req, res) => {

    let validationError = [];
    if (!req.body._id) {
        validationError.push("Id is required")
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
        const vehicleData = await vehicle.findOne({ _id: req.body._id })

        if (!vehicleData) {
            res.json({
                status: 404,
                success: false,
                message: "Data not found"
            })
        }
        if (req.body.vehicleName) {
            vehicleData.vehicleName = req.body.vehicleName;
        }
        if (req.body.description) {
            vehicleData.description = req.body.description;
        }
        if (req.body.ownerId) {
            vehicleData.ownerId = req.body.ownerId;
        }
        if (req.body.model) {
            vehicleData.model = req.body.model;
        }
        if (req.body.make) {
            vehicleData.make = req.body.make;
        }
        if (req.body.mileage) {
            vehicleData.mileage = req.body.mileage;
        }
        if (req.body.fuelType) {
            vehicleData.fuelType = req.body.fuelType;
        }
        if (req.body.year) {
            vehicleData.year = req.body.year;
        }
        if (req.body.plateNumber) {
            vehicleData.plateNumber = req.body.plateNumber;
        }
        if (req.body.pricePerDay) {
            vehicleData.pricePerDay = req.body.pricePerDay;
        }
        
        if (req.file) {
            try {
                const imageUrl = await uploadImg(req.file.buffer, `vehiclerental/${Date.now()}`);
                image = imageUrl;
            } catch (err) {
                console.error("Cloudinary upload error:", err);
                return res.status(500)
                .json({
                    success: false,
                    status: 500,
                    message: "Image upload failed",
                    error: err.message || err
                });
            }
            vehicleData.vehicleImage = image
        }
        const saveData = await vehicleData.save();

        res.json({
            status: 200,
            success: true,
            message: "Data updated successfully",
            data: saveData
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


module.exports = {
    add,
    getAll,
    getSingle,
    deleteData,
    updateData
}