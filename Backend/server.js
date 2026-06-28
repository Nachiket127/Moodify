require('dotenv').config();
const app = require("./src/app")
const connectedToDatabase = require('./src/config/database')

const dns = require("dns")
dns.setServers(["8.8.8.8","1.1.1.1"])

connectedToDatabase();


app.listen("3000", ()=>{
     console.log("port is running on port 3000")
})