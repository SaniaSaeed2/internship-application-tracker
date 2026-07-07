// GLOBAL MIDDLEWARE
// Runs on every single request, no matter the route.

function logger(req, res, next) {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
  next(); // Without this, every request would hang forever.
}

module.exports = logger;
