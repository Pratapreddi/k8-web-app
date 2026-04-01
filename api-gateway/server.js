
const express = require("express");
const axios = require("axios");
const app = express();

app.get("/auth", async (req, res) => {
  const response = await axios.get("http://auth-service:3001/auth");
  res.send(response.data);
});

app.get("/users", async (req, res) => {
  const response = await axios.get("http://user-service:3002/users");
  res.send(response.data);
});

app.listen(3000, () => console.log("Gateway running on 3000"));
