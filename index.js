const express = require("express")
const app = express();
const port = 4004;

const cors = require("cors");
app.use(cors());

const config = require("./Config/db")
const seeder = require("./Config/seeder")
seeder.adminSeeder()
app.use(express.json({limit:"50mb"}))
app.use(express.urlencoded({extended:false}))
const route = require("./Routes/apiRoutes")
app.use("/api",route)


app.listen(port, ()=>{
    console.log("My project is running on port: ",port);
})