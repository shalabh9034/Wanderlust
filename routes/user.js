const express=require("express");
const router=express.Router({mergeParams:true});
const wrapAsync=require("../utils/wrapAsync.js");
const passport=require("passport");
const {saveRedirectUrl}=require("../middleware.js");
const userController=require("../controllers/user.js");

//Signup Route
router.get("/signup",(userController.getSignup));
router.post("/signup",wrapAsync(userController.postSignup));

//Login Route
router.get("/login",userController.getLogin)
router.post("/login",saveRedirectUrl,passport.authenticate("local",{failureRedirect:"/login",failureFlash:true}),wrapAsync(userController.postLogin));

//Logout Route
router.get("/logout",userController.logout);

module.exports=router;