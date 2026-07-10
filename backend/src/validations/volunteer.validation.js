function validateRegister(req, res, next) {
  const { name, email, phone } = req.body;
  
  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    return res.status(400).json({ error: 'Full Name must be at least 2 characters long.' });
  }
  
  if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'A valid email address is required.' });
  }
  
  if (!phone || typeof phone !== 'string' || !/^\+?[0-9\s\-()]{8,18}$/.test(phone)) {
    return res.status(400).json({ error: 'A valid contact number is required (8-18 characters).' });
  }
  
  next();
}

module.exports = {
  validateRegister
};
