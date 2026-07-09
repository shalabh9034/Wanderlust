const express=require("express");
const router=express.Router({mergeParams:true});
const wrapAsync=require("../utils/wrapAsync.js");
const {isLogin,listingAuthorization,validateListing}=require("../middleware.js");
const listingController=require("../controllers/listing.js");
const multer=require("multer");
const {storage}=require("../cloudConfig.js");
const upload = multer({storage});

// Listings Routes

//Index Route
router.get("/",wrapAsync(listingController.index));

//New Route
router.get("/new",isLogin,listingController.new);
router.post("/",isLogin,upload.single("Listing[image][url]"),validateListing,wrapAsync(listingController.create)); 
//Show Route
router.get("/:id",wrapAsync(listingController.show));

//Update route
router.get("/:id/edit",isLogin,listingAuthorization,wrapAsync(listingController.edit));
router.put("/:id",isLogin,listingAuthorization,upload.single("Listing[image][url]"),validateListing,wrapAsync(listingController.update));

//Delete Route
router.delete("/:id",isLogin,listingAuthorization,wrapAsync(listingController.delete));

module.exports=router;