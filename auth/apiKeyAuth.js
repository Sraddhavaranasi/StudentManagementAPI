'use strict';

module.exports = function(req, res, next) {
  const apiKey = req.headers['api-key'];

  if (apiKey && apiKey === 'yourApiKey') {
    next(); // Proceed to the controller
  } else {
    return res.status(403).send({ message: 'Invalid API key' });
  }
};
