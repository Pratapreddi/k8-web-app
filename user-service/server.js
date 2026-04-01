
const express = require("express");
const app = express();

app.get("/users", (req, res) => {
  res.json({ message: "User Service Running" });
});

app.listen(3002, () => console.log("user-service running on 3002"));
