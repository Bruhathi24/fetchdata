const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
const users = [
  {id:1,name:"Bruhathi"},
  {id:2,name:"Vijayasri"},
  {id:3,name:"Akshitha"}
];
app.get("/users", (req, res) => {
  res.json(users);
});
app.listen(5000, () => {
  console.log("Server running on port 5000");
});