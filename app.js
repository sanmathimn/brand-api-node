const express = require("express");
const app = express();

app.use(express.json());

const brandRoutes = require("./routes/brandRoutes");
app.use("/api/brands", brandRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});