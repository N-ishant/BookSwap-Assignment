const express = require("express");
const { addBook, getBooks } = require("../controllers/bookController");
const auth = require("../middlewares/authMiddleware");
const upload = require("../middlewares/multerMiddleware");

const router = express.Router();

router.post("/", auth.authUser, upload.single("image"), addBook);
router.get("/", getBooks);

module.exports = router;