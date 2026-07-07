const Application = require("../models/Application");

// ROUTE-LEVEL MIDDLEWARE
async function findApplication(req, res, next) {
  try {
    const application = await Application.findOne({ _id: req.params.id });

    if (!application) {
      const error = new Error("Application not found");
      error.status = 404;
      return next(error); 
    }

    req.application = application;
    next();
  } catch (err) {
    err.status = 400;
    next(err);
  }
}

module.exports = findApplication;
