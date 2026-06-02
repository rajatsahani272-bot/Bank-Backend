const mongoose=require("mongoose");




function connectionToDB(){
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("Server is connected to database")
    })
    .catch(err =>{
        console.log("Error connecting to db ");
        process.exit(1)
    })
}
connectionToDB();


module.exports=connectionToDB;