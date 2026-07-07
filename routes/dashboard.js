const express = require("express");
const router = express.Router();
const Application = require("../models/Application");
router.get("/", async (req, res, next) => {
  try {
    const [total, applied, interview, rejected, accepted] = await Promise.all([
      Application.countDocuments({}),
      Application.countDocuments({ status: "Applied" }),
      Application.countDocuments({ status: "Interview Scheduled" }),
      Application.countDocuments({ status: "Rejected" }),
      Application.countDocuments({ status: "Accepted" }),
    ]);

    res.render("dashboard", {
      stats: { total, applied, interview, rejected, accepted },
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
