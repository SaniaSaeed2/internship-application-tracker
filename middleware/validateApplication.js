
function validateApplication(req, res, next) {
  const { companyName, jobTitle, location, applicationDate } = req.body;
  const errors = [];

  if (!companyName || !companyName.trim()) errors.push("Company name is required.");
  if (!jobTitle || !jobTitle.trim()) errors.push("Job title is required.");
  if (!location || !location.trim()) errors.push("Location is required.");
  if (!applicationDate) errors.push("Application date is required.");

  if (errors.length > 0) {
    
    return res.status(400).render("applications/form", {
      formTitle: req.method === "POST" ? "Add New Application" : "Edit Application",
      formAction: req.method === "POST" ? "/applications" : `/applications/${req.params.id}?_method=PUT`,
      application: { ...req.body, _id: req.params.id },
      errors,
    });
  }

  next(); 
}

module.exports = validateApplication;
