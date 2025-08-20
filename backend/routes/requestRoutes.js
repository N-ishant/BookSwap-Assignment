const express = require("express");
const {
  createRequest,
  getMyRequests,
  updateRequest,
} = require("../controllers/requestController");
const auth = require("../middlewares/authMiddleware");

const router = express.Router();

router.post("/", auth.authUser, createRequest);
router.get("/", auth.authUser, getMyRequests);
router.put("/", auth.authUser, updateRequest);

module.exports = router;