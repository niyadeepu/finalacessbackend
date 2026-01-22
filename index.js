const express = require("express");
const cors = require("cors");
const BlogModel = require("./model");
require("./connection");

const app = express();

app.use(express.json());
app.use(cors());

// ADD
app.post("/add", async (req, res) => {
  try {
    await BlogModel.create(req.body);
    res.send({ message: "Blog added successfully" });
  } catch (error) {
    res.status(500).send({ message: "Add failed" });
  }
});

// GET
app.get("/get", async (req, res) => {
  try {
    const data = await BlogModel.find();
    res.send(data);
  } catch (error) {
    res.status(500).send(error);
  }
});

app.delete("/delete/:id", async (req, res) => {
  try {
    await BlogModel.findByIdAndDelete(req.params.id);
    res.send({ message: "Blog deleted successfully" });
  } catch (error) {
    res.status(500).send({ message: "Delete failed" });
  }
});

app.put("/update/:id", async (req, res) => {
  try {
    await BlogModel.findByIdAndUpdate(req.params.id, req.body);
    res.send({ message: "Blog updated successfully" });
  } catch (error) {
    res.status(500).send({ message: "Update failed" });
  }
});



app.listen(4000, () => {
  console.log("Backend running on port 4000");
});
