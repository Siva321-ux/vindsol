/**
 * Authentication Middleware
 *
 * Verifies the JWT bearer token in the Authorization header.
 * Attaches the decoded user object to req.user on success.
 */

const jwt = require('jsonwebtoken');

const protect = async (req, res, next) => {
  let token;

  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized — no token provided' });
  }

  try {
    const secret = process.env.JWT_SECRET || 'dev_secret_change_in_production';
    const decoded = jwt.verify(token, secret);
    // Attach user id to request so controllers can use it
    req.user = { id: decoded.id };
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Not authorized — token is invalid or expired' });
  }
};

module.exports = { protect };
