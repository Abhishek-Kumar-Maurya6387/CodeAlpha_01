const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "codealpha_dev_secret_change_me";

/** Requires a valid Bearer token. Attaches req.user = { id, name, email } */
function requireAuth(req, res, next) {
  const header = req.headers["authorization"] || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ error: "Please log in to continue." });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Session expired. Please log in again." });
  }
}

module.exports = { requireAuth, JWT_SECRET };
