'use strict';

const path = require('path');
const http = require('http');
const oas3Tools = require('oas3-tools');
const express = require('express');
//const basicAuth = require('./auth/basicAuth');
//const bearerTokenAuth = require('./auth/bearerTokenAuth'); // Add Bearer Token Auth middleware
//const apiKeyAuth = require('./auth/apiKeyAuth'); // Add API Key Auth middleware
//const jwtAuth = require('./auth/jwtAuth'); // Add JWT Auth middleware
const oauth2Auth = require('./auth/oauth2Auth'); // Add OAuth 2.0 Auth middleware

const serverPort = 5050;

const app = express();

//app.use('/students', basicAuth);
//app.use('/students', bearerTokenAuth);
//app.use('/students', apiKeyAuth);
//app.use('/students', jwtAuth);
app.use('/students', oauth2Auth);

const options = {
  routing: {
    controllers: path.join(__dirname, './controllers'),
  },
};

const expressAppConfig = oas3Tools.expressAppConfig(
  path.join(__dirname, 'api/openapi.yaml'),
  options
);

// Apply rest of Swagger config AFTER middleware
const swaggerApp = expressAppConfig.getApp();
app.use(swaggerApp); 

http.createServer(app).listen(serverPort, function () {
  console.log(` Server is listening on http://localhost:${serverPort}`);
  console.log(` Swagger UI: http://localhost:${serverPort}/docs`);
});
