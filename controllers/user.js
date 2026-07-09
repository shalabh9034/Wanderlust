const User=require("../models/user.js");

module.exports.getSignup=(req,res)=>{
    res.render("users/signup.ejs");
};

module.exports.postSignup=async (req,res,next)=>{
    try{
        let {email,username,password}=req.body
        let newUser=new User({
            email:email,
            username:username
        });
        let result=await User.register(newUser,password);
        req.login(result,(err)=>{
            if(err){
                 return next(err);
            }
            console.log(result);
            req.flash("success","Welcome to Wanderlust");
            return res.redirect("/listings");
        })
        
    }
    catch(err){
        req.flash("error",err.message);
        console.log(err);
        return res.redirect("/signup");
    }
}

module.exports.getLogin=(req,res)=>{
    res.render("users/login.ejs");
};

module.exports.postLogin=async (req,res)=>{
    req.flash("success","Welcome to Wanderlust");
    if(!res.locals.redirectUrl){
        return res.redirect("/listings");

    }
    return res.redirect(res.locals.redirectUrl);
};

module.exports.logout=(req,res,next)=>{
    req.logout((err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","You are Logged Out!");
        return res.redirect("/listings");
    })
    
};
