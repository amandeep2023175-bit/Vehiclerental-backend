const query = require("./queryModel");

const add = async (req, res) => {
    try {
        let queryObj = new query();

        queryObj.name = req.body.name;
        queryObj.email = req.body.email;
        queryObj.message = req.body.message;
        queryObj.subject = req.body.subject;

        const saveQuery = await queryObj.save();

        res.json({
            status: 200,
            success: true,
            message: "Data added successfully",
            data: saveQuery
        });
    } catch (err) {
        res.json({
            status: 500,
            success: false,
            message: "Internal server error",
            error: err.message
        });
    }
};


const getAll = async (req, res) => {
    try {
        const queryData = await query.find();

        res.json({
            status: 200,
            success: true,
            message: "Data loaded successfully",
            data: queryData
        });
    } catch (err) {
        res.json({
            status: 500,
            success: false,
            message: "Internal server error",
            error: err.message
        });
    }
};

module.exports = {
    add,
    getAll
};
