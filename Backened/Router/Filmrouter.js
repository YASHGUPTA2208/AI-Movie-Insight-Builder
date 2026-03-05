const express = require("express");
const upload = require("../Middlewear/upload");
const { uploadMovie } = require("../Controller/Filmcontroller");
const protect = require("../Middlewear/Jwt");
const filmrouter = express.Router();



filmrouter.post(
  "/upload-movie",
  protect,
  upload.fields([
    { name: "poster", maxCount: 1 },
    { name: "video", maxCount: 1 }
  ]),
  uploadMovie
);

module.exports = filmrouter;