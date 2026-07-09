const mongoose=require("mongoose");
const Listing=require("../models/listing.js");
const path = require("path");
require("dotenv").config({
    path: path.join(__dirname, "../.env"),
});
let data=require("./data2.js");
const dbUrl=process.env.ATLAS_URL;
data=data.map(el=>({...el,owner:'6a4f47b2db228c0803e1a29c'}));
console.log(data);
main()
.then((result)=>{
    console.log("connection successfull");
    Listing.insertMany(data);
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect(dbUrl);
}




