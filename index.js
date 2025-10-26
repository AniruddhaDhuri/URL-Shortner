const express = require("express");
const path = require("path");
const URL = require("./models/url");
const { connectMongoDB } = require("./connect");
const { default: mongoose } = require("mongoose");
const cookieparser = require("cookie-parser");
const app = express();

const urlRoute = require("./routes/url");
const staticRoute = require("./routes/staticRouter");
const userRoute = require("./routes/user");
const { restrictToLoggedinUserOnly, checkAuth } = require("./middlewares/auth");

app.set("view-engine", "ejs");
app.set("views", path.resolve("./views"));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieparser());

app.use("/url", restrictToLoggedinUserOnly, urlRoute);
app.use("/user", userRoute);
app.use("/", checkAuth, staticRoute);

app.get("/:shortId", async (req, res) => {
  const shortId = req.params.shortId;
  const entry = await URL.findOneAndUpdate(
    {
      shortId,
    },
    {
      $push: {
        visitHistory: {
          timestamp: Date.now(),
        },
      },
    }
  );
  res.redirect(entry.redirectURL);
});

connectMongoDB("mongodb://127.0.0.1:27017/url-shortner").then(() =>
  console.log("mongodb connected")
);

app.listen(8001, () => console.log("server started"));
