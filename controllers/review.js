const Listing=require("../models/listing.js");
const Review=require("../models/reviews.js");

module.exports.create=async(req,res)=>{
  let {id}=req.params;
  let currListing=await Listing.findById(id);
  let newReview=new Review(req.body.Review);
  newReview.author=res.locals.currUser._id;
  await newReview.save();
  currListing.reviews.push(newReview);
  await currListing.save();
  req.flash("success","New Review Created!");
  res.redirect(`/listings/${id}`);
};

module.exports.delete=async (req,res)=>{
  let {id,reviewId}=req.params;
  await Listing.findByIdAndUpdate(id,{$pull:{reviews:reviewId}});
  await Review.findByIdAndDelete(reviewId);
  req.flash("success","Review Deleted!");
  res.redirect(`/listings/${id}`);
};