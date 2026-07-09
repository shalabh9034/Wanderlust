if(process.env.NODE_ENV !="production"){
  require('dotenv').config();
}
const express=require("express");
const app=express();
const path=require("path");
const mongoose=require("mongoose");
const methodOverride = require('method-override');
const ejsMate=require("ejs-mate");
const expressError=require("./utils/expressError.js");
const listingRoute=require("./routes/listing.js");
const reviewRoute=require("./routes/review.js");
const userRoute=require("./routes/user.js");
const session=require("express-session");
const MongoStore = require('connect-mongo');
const flash = require('connect-flash');
const User=require("./models/user.js");
const passport=require("passport");
const LocalStrategy=require("passport-local");
const dbUrl=process.env.ATLAS_URL;
let port=3000;

if(!dbUrl){
  throw new Error("ATLAS_URL is missing from the environment");
}

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));
app.locals.success=[];
app.locals.failure=[];
app.locals.currUser=null;
app.use(express.static(path.join(__dirname,"/public")));
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(methodOverride('_method'));
app.engine('ejs', ejsMate);

passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

async function startServer() {
  await mongoose.connect(dbUrl, {
    serverSelectionTimeoutMS: 10000,
  });
  console.log("connection successfull");

  const store=MongoStore.create({
    client:mongoose.connection.getClient(),
    collectionName:"sessions_v2",
    touchAfter:24*3600,
  });
  store.on("error",(err)=>{
    console.log("error in mongo store",err);
  });

  const sessionOption={
      store:store,
      secret:process.env.SECRET,
      resave:false,
      saveUninitialized:true,
      cookie:{
        expires:Date.now()+ 7*24*3600*1000,
        maxAge:7*24*3600*1000,
        httpOnly:true,
      }
  };

  app.use(session(sessionOption));
  app.use(flash());
  app.use(passport.initialize());
  app.use(passport.session());
}
startServer()
.then(()=>{
  //Flash Middleware
  app.use((req,res,next)=>{
    res.locals.success=req.flash("success");
    res.locals.failure=req.flash("error");
    res.locals.currUser=req.user;
    next();
  })

  //Listing Route
  app.use("/listings",listingRoute);

  //Review Route
  app.use("/listings/:id/reviews",reviewRoute);

  //User Route
  app.use("/",userRoute);

  // Miscellaneous Route
  app.use((req, res, next) => {
      throw new expressError(404, "Page not found");
  });

  //Error Handler Middleware
  app.use((err,req,res,next)=>{
    if(res.headersSent){
      return next(err);
    }
    let {status=500,message="something went wrong!"}=err;
    return res.status(status).render("listings/error.ejs",{status,message});
  })

  app.listen(port,()=>{
      console.log(`app is listening on ${port}`);
  })
})
.catch((err)=>{
  console.error("MongoDB connection failed:", err.message);
  process.exit(1);
});
