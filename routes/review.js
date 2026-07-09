const express=require("express");
const router=express.Router({mergeParams:true});
const wrapAsync=require("../utils/wrapAsync.js");
const {validateReviews}=require("../middleware.js");
const {isLogin,reviewAuthorization}=require("../middleware.js");
const reviewController=require("../controllers/review.js");

// Listings Routes

//Create Review Route
router.post("/",isLogin,validateReviews,wrapAsync(reviewController.create));

//Delete Review
router.delete("/:reviewId",isLogin,reviewAuthorization,wrapAsync(reviewController.delete));

module.exports=router;