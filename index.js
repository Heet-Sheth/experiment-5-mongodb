const express = require("express");
const mongoose = require("mongoose");
const Product = require("./user_schema");
const app = express();
const port = 3000;

//LMS : experiment 2.1.1

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/Products", async function (request, response) {
  try {
    const products = await Product.find();

    if (products.length == 0)
      return response.status(404).send("no products found");

    return response.status(200).send(products);
  } catch (error) {
    console.log(error);
    response.status(500).send("something went wrong");
  }
});

app.get("/products/:id", async function (request, response) {
  try {
    const product = Product.findById(request.params.id);

    if (product == null) return response.status(404).send("no products found");

    response.status(200).send(product);
  } catch (error) {
    console.log(error);
    response.status(500).send("something went wrong");
  }
});

app.post("/products", async function (request, response) {
  try {
    const product = request.body;
    const newProduct = await Product.create(product);
    response.status(200).send("Added successfully:", newProduct);
  } catch (error) {
    console.log(error);
    response.status(500).send("something went wrong");
  }
});

app.delete("/product/:id", async function (request, response) {
  try {
    const deletedProduct = await Product.findByIdAndDelete(request.params.id);

    if (deletedProduct == null)
      return response.status(404).send("no products found");

    response.status(200).send("Deleted asuccessfully");
  } catch (error) {
    console.log(error);
    response.status(500).send("Somewthing went wronmg.");
  }
});

app.put("/product/:id", async function (request, response) {
  try {
    const updatedData = req.body;

    const updatedProduct = await Product.findByIdAndUpdate(
      request.params.id,
      updatedData,
    );

    if (updatedProduct == null)
      return response.status(404).send("Issues updating.");

    response.status(200).send("Udated success:", updatedProduct);
  } catch (error) {
    console.log(error);
    response.status(500).send("Somewthing went wronmg.");
  }
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);

  try {
    mongoose.connect("mongodb://127.0.0.1:27017/product");
    console.log("mongo db connected");
  } catch (error) {
    console.log(error);
  }
});
