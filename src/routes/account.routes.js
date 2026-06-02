const express=require("express");
const authMiddleware=require("../middleware/auth.middleware")



const router=express.Router();


/* 
* - POST /aoi/accounts/
* create a new account
protecd account

*/


router.post("/",authMiddleware.authMiddleware , accountCont)








module.exports=router;