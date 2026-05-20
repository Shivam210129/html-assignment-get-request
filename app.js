const express = require("express");

const app = express();
const PORT = 3000;


const productRoutes = require("./routes/products");


app.use("/api", productRoutes);


app.get("/", (req, res) => {
  res.send("Welcome to Product App");
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});