const { default: mongoose } = require("mongoose");

const productSchema = mongoose.Schema({
  name: String,
  price: Number,
  details: Object,
});

module.exports = mongoose.model("Product", productSchema);
