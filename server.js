const app=require("./src/app");
require("dotenv").config();
const connectionToDB=require("./src/config/db")


app.listen(3000,()=>{
    console.log("Server is running at port 3000");
})