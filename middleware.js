const Listing=require("./models/listing.js");
const expressError=require("./utils/expressError.js");
const {listingSchema}=require("./schema.js");
const {reviewSchema}=require("./schema.js");
const Review = require("./models/reviews.js");
const isLogin=(req,res,next)=>{
    if(!req.isAuthenticated()){
        req.session.redirectUrl=req.originalUrl;
        req.flash("error","Please login to Wanderlust");
        return res.redirect("/login");
    }
    next();
}
const saveRedirectUrl=(req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl=req.session.redirectUrl;
    }
    next();
}
const listingAuthorization=async (req,res,next)=>{
    let {id}=req.params; 
    const currListing=await Listing.findById(id);
    if(!(currListing.owner._id.equals(res.locals.currUser._id))){
      req.flash("error","You are not the owner of the Listing");
      return res.redirect(`/listings/${id}`);
    }
    next();
}
const reviewAuthorization=async (req,res,next)=>{
      let {id,reviewId}=req.params;
      const currReview=await Review.findById(reviewId);
      if(!(res.locals.currUser._id.equals(currReview.author))){
        req.flash("error","You are not the owner of the Review");
        return res.redirect(`/listings/${id}`);
      }
      next();
   
}
const validateListing= (req,res,next)=>{
  let {error}=listingSchema.validate(req.body);
   if(error){
    let errMsg=error.details.map(el=> el.message).join(",");
        throw new expressError(400,errMsg);
      }
   else{
    next();
   }
};
const validateReviews=(req,res,next)=>{
  let {error}=reviewSchema.validate(req.body);
  if(error){
    let errMsg=error.details.map(el=> el.message).join(",");
    throw new expressError(400,errMsg);
  }
  else{
    next();
  }
};
module.exports = {
    isLogin,
    saveRedirectUrl,
    listingAuthorization,
    validateListing,
    validateReviews,
    reviewAuthorization
};