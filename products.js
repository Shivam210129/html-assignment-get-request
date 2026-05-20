const express = require("express");
const path = require("path");

const router = express.Router();


router.get("/products", (req, res) => {
  console.log("Fetching All Products");

  
  res.sendFile(path.join(__dirname, "../VIEW/products.html"));
});

module.exports = router;