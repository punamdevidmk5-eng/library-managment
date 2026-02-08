const mongoose = require('mongoose');
const data = require("./data.js");
const Listing = require("../models/listing.js");
mongoose.connect('mongodb://127.0.0.1:27017/edtech').then(() => {
  console.log("connection is successful");
}).catch(() => {
  console.log("error 404 found");
});

const initDb =async()=>{
   await Listing.deleteMany({});
  await Listing.insertMany(data.data);

};
initDb();