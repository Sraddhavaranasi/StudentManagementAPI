'use strict';

var utils = require('../utils/writer.js');
var Default = require('../service/DefaultService');

// Use the Basic Authentication middleware before calling these methods

module.exports.studentsGET = function studentsGET (req, res, next) {
  Default.studentsGET()
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.studentsIdDELETE = function studentsIdDELETE (req, res, next, id) {
  Default.studentsIdDELETE(id)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.studentsIdGET = function studentsIdGET (req, res, next, id) {
  Default.studentsIdGET(id)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.studentsIdPUT = function studentsIdPUT (req, res, next, body, id) {
  Default.studentsIdPUT(body, id)
    .then(function (response) {
      utils.writeJson(res, response);
    })
    .catch(function (response) {
      utils.writeJson(res, response);
    });
};

module.exports.studentsPOST = function studentsPOST (req, res, next, body) {
  // Here the middleware has already checked if the request is authorized
  console.log('📩 Received POST /students with Body:', body);
  // Logic for saving student data goes here, for now we'll just simulate success

  // This should be where you integrate your logic for saving the student in a database
  Default.studentsPOST(body)
    .then(function (response) {
      // Assuming the service has logic to save the student and return response
      console.log('✅ Student created:', body);
      utils.writeJson(res, { message: 'Student created successfully', data: body }, 201);
    })
    .catch(function (response) {
      console.error('❌ Error in creating student:', response);
      utils.writeJson(res, response, 500); // Internal Server Error
    });
};
