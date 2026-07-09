const Joi = require('joi');
module.exports.listingSchema=Joi.object({
    Listing:Joi.object({
        title:Joi.string().required(),
        description:Joi.string().required(),
        price:Joi.number().required().min(0),
        location:Joi.string().required(),
        country:Joi.string().required(),
        image:{
            url:Joi.string().allow("",null),
        },
        category:Joi.string().required().valid(
            "Room",
            "Iconic City",
            "Mountain",
            "Castle",
            "Pool",
            "Camping",
            "Villa",
            "Arctic",
            "Parks",
            "Domes"
        )
    }).required()
})
module.exports.reviewSchema=Joi.object({
    Review:Joi.object({
        rating:Joi.number().min(1).max(5).required(),
        comment:Joi.string().required(),
        created_at:Joi.date(),
        
    }).required(),
})