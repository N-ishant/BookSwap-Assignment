const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: String,
    author: String,
    condition: String,
    image: { type: Buffer },
    imageType: { type: String },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { toJSON: { virtuals: true } }
);

bookSchema.virtual("imageBase64").get(function () {
  if (this.image && this.imageType) {
    return `data:${this.imageType};base64,${this.image.toString("base64")}`;
  }
});

module.exports = mongoose.model("Book", bookSchema);