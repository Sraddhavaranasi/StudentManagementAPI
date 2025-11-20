'use strict';

module.exports = function(req, res, next) {
  const token = req.headers['authorization'];

  if (!token) {
    return res.status(403).send({ message: 'No token provided' });
  }

  // OAuth2 token validation (Assume a function to verify token)
  validateOAuth2Token(token, function(err, user) {
    if (err) {
      return res.status(403).send({ message: 'Invalid OAuth token' });
    }

    req.user = user; // Attach the user from the OAuth token to the request
    next(); // Proceed to controller
  });
};

function validateOAuth2Token(token, callback) {
  // Simulate OAuth2 validation
  if (token === 'validOAuth2Token') {
    callback(null, { id: 123, name: 'OAuth User' });
  } else {
    callback('Invalid token', null);
  }
}
