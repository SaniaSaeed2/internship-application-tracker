const express = require("express");
const router = express.Router();
const Application = require("../models/Application");
const validateApplication = require("../middleware/validateApplication");
const findApplication = require("../middleware/findApplication");

const STATUS_OPTIONS = ["Applied", "Interview Scheduled", "Rejected", "Accepted"];
router.get("/", async (req, res, next) => {
  try {
    const { search, status } = req.query;
    const filter = {};

    if (search) {
      
      filter.$or = [
        { companyName: { $regex: search, $options: "i" } },
        { jobTitle: { $regex: search, $options: "i" } },
      ];
    }

    if (status && STATUS_OPTIONS.includes(status)) {
      filter.status = status;
    }

    const applications = await Application.find(filter).sort({ createdAt: -1 });

    res.render("applications/index", {
      applications,
      search: search || "",
      status: status || "",
      statusOptions: STATUS_OPTIONS,
    });
  } catch (err) {
    next(err);
  }
});

router.get("/new", (req, res) => {
  res.render("applications/form", {
    formTitle: "Add New Application",
    formAction: "/applications",
    application: {},
    errors: [],
  });
});

// POST /applications -> create a new application
router.post("/", validateApplication, async (req, res, next) => {
  try {
    const { companyName, jobTitle, location, applicationDate, status, notes } = req.body;
    await Application.create({ companyName, jobTitle, location, applicationDate, status, notes });
    res.redirect("/applications");
  } catch (err) {
    next(err);
  }
});

// GET /applications/:id -> view a single application's details
router.get("/:id", findApplication, (req, res) => {
  res.render("applications/show", { application: req.application });
});

// GET /applications/:id/edit -> show the edit form, pre-filled
router.get("/:id/edit", findApplication, (req, res) => {
  res.render("applications/form", {
    formTitle: "Edit Application",
    formAction: `/applications/${req.application._id}?_method=PUT`,
    application: req.application,
    errors: [],
  });
});

// PUT /applications/:id -> update an existing application
// Reached via method-override, since HTML forms can only natively send GET/POST.
router.put("/:id", findApplication, validateApplication, async (req, res, next) => {
  try {
    const { companyName, jobTitle, location, applicationDate, status, notes } = req.body;
    await Application.findOneAndUpdate(
      { _id: req.params.id },
      { companyName, jobTitle, location, applicationDate, status, notes },
      { new: true, runValidators: true }
    );
    res.redirect(`/applications/${req.params.id}`);
  } catch (err) {
    next(err);
  }
});

// DELETE /applications/:id -> delete an application
router.delete("/:id", findApplication, async (req, res, next) => {
  try {
    await Application.findOneAndDelete({ _id: req.params.id });
    res.redirect("/applications");
  } catch (err) {
    next(err);
  }
});

module.exports = router;
