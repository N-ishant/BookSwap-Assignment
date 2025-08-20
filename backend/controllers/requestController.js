const Request = require("../models/Request");

exports.createRequest = async (req, res) => {
  try {
    const { bookId } = req.body;
    const request = await Request.create({
      book: bookId,
      requester: req.user._id,
    });
    res.json(request);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getMyRequests = async (req, res) => {
  try {
    const requests = await Request.find({ requester: req.user._id }).populate(
      "book"
    );
    res.json(requests);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.updateRequest = async (req, res) => {
  try {
    const { requestId, status } = req.body;
    const request = await Request.findByIdAndUpdate(
      requestId,
      { status },
      { new: true }
    );
    res.json(request);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};