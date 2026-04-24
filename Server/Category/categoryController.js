const category = require("./CategoryModel")
const { uploadImg } = require('../../cloudinaryConfig');

const add = async (req, res) => {
    let validationError = [];

    if (!req.body.categoryName) {
        validationError.push("CategoryName is required");
    }
    if (!req.body.description) {
        validationError.push("Description is required");
    }
    if (!req.file) {
        validationError.push("Image is required");
    }

    if (validationError.length > 0) {
        return res.json({
            status: 422,
            success: false,
            message: "Validation error occurred",
            error: validationError
        });
    }

    try {
        const existingcategory = await category.findOne({ categoryName: req.body.categoryName });
        if (existingcategory) {
            return res.json({
                status: 422,
                success: false,
                message: "Data already exists",
                data: existingcategory
            });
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

        const categoryObj = new category({
            categoryName: req.body.categoryName,
            description: req.body.description,
            categoryImage: image
        });

        const savedcategory = await categoryObj.save();
        res.json({
            status: 200,
            success: true,
            message: "Data added successfully",
            data: savedcategory
        });

    } catch (err) {
        res.json({
            status: 500,
            success: false,
            message: "Internal server error",
            errors: err.message
        });
    }
};


const getAll = async (req, res) => {
    const totalCount = await category.countDocuments().exec();

    category.find()
        .then((categoryData) => {
            res.json({
                status: 200,
                success: true,
                message: "Data loaded Successfully",
                data: categoryData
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
        category.findOne({ _id: req.body._id })
            .then((categoryData) => {
                if (!categoryData) {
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
                        data: categoryData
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
        category.findOne({ _id: req.body._id })
            .then((categoryData) => {
                if (!categoryData) {
                    res.json({
                        status: 404,
                        success: false,
                        message: "Data not found"
                    })
                }
                else {
                    category.deleteOne({ _id: req.body._id })
                        .then(() => {
                            res.json({
                                status: 200,
                                success: true,
                                message: "Data deleted successfully",
                                data: categoryData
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
        validationError.push("ID is required")
    }
    if (validationError.length > 0) {
        return res.json({
            status: 422,
            success: false,
            message: "Validation error occurred",
            error: validationError
        })
    }
    try {
        const categoryData = await category.findOne({ _id: req.body._id })
        if (!categoryData) {
            return res.json({
                status: 404,
                success: false,
                message: "Data not found"
            })
        }
        if (req.body.categoryName) {
            categoryData.categoryName = req.body.categoryName;
        }
        if (req.body.description) {
            categoryData.description = req.body.description;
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
            categoryData.categoryImage = image
        }

        const saveData = await categoryData.save();

        res.json({
            status: 200,
            success: true,
            message: "Data updated successfully",
            data: saveData
        })
    }
    catch (err) {
        return res.json({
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
};