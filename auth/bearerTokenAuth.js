'use strict';

module.exports = function(req, res, next) {
  const token = req.headers['authorization'];

  if (!token) {
    return res.status(403).send({ message: 'No token provided' });
  }

  const bearer = token.split(' ');
  const bearerToken = bearer[1];

  if (bearerToken === 'mysecrettoken123') {
    next(); // Token is valid, proceed to the controller
  } else {
    return res.status(403).send({ message: 'Invalid token' });
  }
};
