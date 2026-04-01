
const express = require("express");
const app = express();

app.get("/auth", (req, res) => {
  res.json({ message: "Auth Service Running" });
});

app.listen(3001, () => console.log("auth-service running on 3001"));
