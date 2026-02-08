const express = require("express");
const path = require("path");
const mongoose = require("mongoose");

const app = express();
const port = 8080;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

const Listing = require("./models/listing.js");
const User = require("./models/user.js");
mongoose.connect("mongodb://127.0.0.1:27017/edtech")
  .then(() => console.log("dtatabase connected"))
  .catch(err => console.log(err));
app.listen(port, () => {
  console.log(`Server is running `);
});
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
let loggedInUserId = null;
app.get("/", (req, res) => {
  res.render("login");
});
app.get("/signup", (req, res) => {
  res.render("signup");
});
app.post("/signup/add", async (req, res) => {
    const user = new User(req.body);
    await user.save();
    res.redirect("/");
});
app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username, password });
  if (!user) {
    return res.render("wrong.ejs");
  }
  loggedInUserId = user._id;
  res.render("activity.ejs",{users:user});
});
app.get("/borrow", async (req, res) => {
  const all = await Listing.find({});
  res.render("listing.ejs", { all });
});
app.get("/listing/:id", async (req, res) => {
    if (!loggedInUserId) {
      return res.render("wrong.ejs");
    }
    const book = await Listing.findById(req.params.id);
    const user = await User.findById(loggedInUserId);
    if (!user) {
      return res.send("User not found");
    }
    user.borrowedBooks.push({ title: book.title });
    user.borrowedBookCount += 1;
    await user.save();
   res.render("activity.ejs", { users: user });
  });
app.post("/return", async (req, res) => {
    if (!loggedInUserId) {
      return res.render("wrong.ejs");
    }
    const { title } = req.body;
    const user = await User.findById(loggedInUserId);
    if (!user) {
      return res.send("User not found");
    }
    user.borrowedBooks = user.borrowedBooks.filter(
      book => book.title !== title
    );
    if (user.borrowedBookCount > 0) {
      user.borrowedBookCount -= 1;
    }
    await user.save();
    res.render("activity.ejs", { users: user });
});

