const mongoose = require("mongoose")

const bookingSchema = new mongoose.Schema({
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: "Owners", default: null },
    vehicleId: { type: mongoose.Schema.Types.ObjectId, ref: "Vehicles", default: null },
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: "Customers", default: null },
    startDate: { type: String, default: null },
    endDate: { type: String, default: null },
    status: { type: String, default: "Pending" },
    createdAt: { type: Date, default: Date.now() },
})

module.exports = new mongoose.model("Bookings", bookingSchema)
