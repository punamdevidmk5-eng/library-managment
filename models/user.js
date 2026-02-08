const mongoose = require('mongoose');

const listingSchema= new mongoose.Schema({
  username: String,
  password: String,
  borrowedBookCount: {
   type :Number,
   default:0,
  },
  borrowedBooks: [
    {
      title: String
    }
  ]
});

const User=mongoose.model("User",listingSchema);
module.exports= User;