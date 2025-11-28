// https://docs.docker.com/build/concepts/dockerfile/
const { configDotenv } = require("dotenv");
const express = require("express");
const mongoose = require("mongoose");
const SchemaModel = require("./models/sample");

const app = express();

configDotenv();

(async () => {
  try {
    const connection = await mongoose.connect(process.env.DATABASE_URI || "");
    console.log(`Mongodb Connected: ${connection.connection.host}`);
    await SchemaModel.create({
      name: "Kaviarasan R",
    });
  } catch (error) {
    console.log(error);
  }
})();

app.get("/", (req, res) => {
  console.log("ENV Message: ", process.env.MESSAGE);
  res.send("Hello from Dockerized Express!");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
