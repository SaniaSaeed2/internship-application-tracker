const express = require("express");
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const path = require("path");

const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");
const dashboardRoutes = require("./routes/dashboard");
const applicationRoutes = require("./routes/applications");

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/internship_tracker";

// ---------- View engine ----------
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ---------- Global middleware ----------
// Order matters: these run on EVERY request, top to bottom.
app.use(logger);                                  // custom logging middleware
app.use(express.json());                          // parses JSON request bodies (req.body)
app.use(express.urlencoded({ extended: true }));   // parses HTML form submissions (req.body)
app.use(express.static(path.join(__dirname, "public"))); // serves CSS/JS/images from /public
app.use(methodOverride("_method"));                // lets forms send PUT/DELETE via ?_method=PUT

// ---------- Routes ----------
app.get("/", (req, res) => res.redirect("/dashboard"));
app.use("/dashboard", dashboardRoutes);
app.use("/applications", applicationRoutes);

// ---------- 404 handler ----------
// Runs only if NO route above matched. Must come after all real routes.
app.use((req, res) => {
  res.status(404).render("404", { path: req.originalUrl });
});

// ---------- Centralized error-handling middleware ----------
// Must be registered LAST. Any next(err) call anywhere in the app ends up here.
app.use(errorHandler);

// ---------- Start server after DB connects ----------
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  });
