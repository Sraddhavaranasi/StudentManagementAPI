const atob = require('atob');

module.exports = function (req, res, next) {
  console.log('🔐 Basic Auth middleware triggered'); // Log

  const authHeader = req.headers['authorization'];

  if (!authHeader || !authHeader.startsWith('Basic ')) {
    res.setHeader('WWW-Authenticate', 'Basic realm="StudentManagementAPI"');
    return res.status(401).json({ message: 'Missing or invalid Authorization header' });
  }

  const base64Credentials = authHeader.split(' ')[1];
  const credentials = atob(base64Credentials);
  const [username, password] = credentials.split(':');

  console.log(`🔍 Username: ${username}, Password: ${password}`);

  if (username === 'admin' && password === 'password123') {
    console.log('✅ Auth successful');
    return next();
  }

  console.log('❌ Auth failed');
  return res.status(401).json({ message: 'Invalid username or password' });
};
