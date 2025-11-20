const jwt = require('jsonwebtoken');

module.exports = function(req, res, next) {
  const token = req.headers['authorization'];

  if (!token) {
    return res.status(403).send({ message: 'No token provided' });
  }

  const bearer = token.split(' ');
  const bearerToken = bearer[1];

  jwt.verify(bearerToken, 'yourSecretKey', function(err, decoded) {
    if (err) {
      return res.status(403).send({ message: 'Failed to authenticate token' });
    }
    req.userId = decoded.id; // Add user id from the decoded token to request
    next(); // Proceed to controller
  });
};
