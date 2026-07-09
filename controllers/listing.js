const geocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const Listing=require("../models/listing.js");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const accessToken=process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: accessToken });

module.exports.index=async (req,res,next)=>{
  let {category}=req.query;
  let allListing;
  if(category){
    allListing=await Listing.find({category:category});
  }
  else{
    allListing=await Listing.find({});
  }
  res.render("listings/index.ejs",{allListing});
};

module.exports.new=(req,res)=>{
  res.render("listings/new.ejs");
};

module.exports.create=async (req,res,next)=>{
  let url=req.file.path;
  let filename=req.file.filename;
  
  let coordinate=await geocodingClient.forwardGeocode({
    query: `${req.body.Listing.location},${req.body.Listing.country}`,
    limit: 1
  })
  .send();
  req.body.Listing={...req.body.Listing,owner:req.user._id,geolocation:coordinate.body.features[0].geometry};
  console.log(req.body.Listing);
  const newListing=new Listing(req.body.Listing);
  newListing.image={url,filename};
  await newListing.save();
  req.flash("success","New Listing Created!");
  res.redirect("/listings");
};

module.exports.show=async (req,res,next)=>{
    let {id}=req.params;
    const listing=await Listing.findById(id)
    .populate({
      path:"reviews",
      populate:{
        path:"author",
      }
    })
    .populate("owner");
    if(!listing){
      req.flash("error","Listing You Asked For Does Not Exist");
      return res.redirect("/listings");
    }
    res.render("listings/show.ejs",{id,listing});
};

module.exports.edit=async (req,res)=>{
  let {id}=req.params;
  const listing=await Listing.findById(id);
  if(!listing){
      req.flash("error","Listing You Asked For Does Not Exist");
      return res.redirect("/listings");
  }
  res.render("listings/edit.ejs",{id,listing});
};

module.exports.update=async (req,res)=>{
  let {id}=req.params;
  const editListing=req.body.Listing;
  if(req.file){
    let url=req.file.path;
    let filename=req.file.filename;
    editListing.image={url,filename};
  }
   
  let coordinate=await geocodingClient.forwardGeocode({
    query: `${editListing.location},${editListing.country}`,
    limit: 1
  })
  .send();
  editListing.geolocation=coordinate.body.features[0].geometry;
  await Listing.findByIdAndUpdate(id,editListing);
  req.flash("success","Listing Edited!");
  res.redirect(`/listings/${id}`);
};

module.exports.delete=async (req,res)=>{
  let {id}=req.params;
  await Listing.findByIdAndDelete(id);
  req.flash("success","Listing Deleted");
  res.redirect("/listings");
};
