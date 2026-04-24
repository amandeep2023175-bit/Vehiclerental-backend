const user = require("../Server/User/userModel")
const bcrypt = require("bcrypt")
const saltRound = 10

adminSeeder = () => {
    user.findOne({ email: "admin@gmail.com" })
        .then((userData) => {
            if (!userData) {
                let userObj = new user()
                userObj.name = "admin"
                userObj.email = "admin@gmail.com"
                userObj.password = bcrypt.hashSync("admin123", saltRound)
                userObj.userType = 1
                userObj.save()
                console.log("Admin seeded")
            }
            else{
                console.log("Admin already exists")
            }
        })
        .catch((err)=>{
            console.log(err)
        })
}
module.exports={adminSeeder}