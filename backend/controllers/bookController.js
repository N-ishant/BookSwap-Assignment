const bookModel = require("../models/Book")

module.exports.addBook = async (req, res) => {
     try {
       const { title, author, condition } = req.body;
       const book = await bookModel.create({
         title,
         author,
         condition,
         owner: req.user._id,
         image: req.file?.buffer,
         imageType: req.file?.mimetype,
       });
         return res.status(201).json(book);
     } catch (error) {
       res.status(400).json({ message: error.message });
     }
};

module.exports.getBooks = async (req, res) => {
  try {
    const books = await bookModel.find().populate("owner", "username");
    res.json(books);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};