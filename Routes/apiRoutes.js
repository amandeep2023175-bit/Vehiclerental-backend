const route = require("express").Router();

const categoryController = require("../Server/Category/categoryController")
const customerController = require("../Server/Customer/customerController")
const userController = require("../Server/User/userController")
const ownerController = require("../Server/Owner/ownerController")
const vehicleController = require("../Server/Vehicle/vehicleController")
const bookingController = require("../Server/Booking/bookingController")
const queryController = require("../Server/Query/queryController")

const multer = require("multer")

const storage = multer.memoryStorage();
const fileUpload = multer({ storage });
const path = require('path');
//category

route.post("/category/getall", categoryController.getAll)
route.post("/category/getSingle", categoryController.getSingle)
route.post("/category/delete", categoryController.deleteData)


//Customer
route.post("/customer/register", customerController.register)
route.post("/customer/getAll", customerController.getAll)
route.post("/customer/getSingle", customerController.getSingle)
route.post("/customer/deleteData", customerController.deleteData)


//User
route.post("/user/login", userController.login)
route.post("/user/status", userController.userStatus)

//Owner
route.post("/owner/register", ownerController.ownerRegister)
route.post("/owner/getAll", ownerController.getAll)
route.post("/owner/getSingle", ownerController.getSingle)


//Vehicle

route.post("/vehicle/getAll", vehicleController.getAll)
route.post("/vehicle/getSingle", vehicleController.getSingle)
route.post("/vehicle/delete", vehicleController.deleteData)


//booking

route.post("/booking/getall", bookingController.getAll)
route.post("booking/getSingle", bookingController.getSingle)
route.post("/booking/delete", bookingController.deleteData)
route.post("/booking/updatestatus", bookingController.updateStatus)

//Query
route.post("/query/add", queryController.add)
route.post("/query/getAll", queryController.getAll)


//middleware
route.use(require("../Config/middleware"))
route.post("/category/add",fileUpload.single('categoryImage'), categoryController.add)
route.post("/category/update",fileUpload.single('categoryImage'), categoryController.updateData)

route.post("/vehicle/add",fileUpload.single('vehicleImage'), vehicleController.add)
route.post("/vehicle/update",fileUpload.single('vehicleImage'), vehicleController.updateData)



route.post("/customer/updateData", customerController.updateData)

route.post("/owner/updateData", ownerController.updateData)

route.post("/booking/add", bookingController.add)

module.exports = route;

