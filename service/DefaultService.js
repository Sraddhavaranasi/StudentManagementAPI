'use strict';

const students = []; // Global in-memory store

/**
 * Get all students
 */
exports.studentsGET = function () {
  return new Promise(function (resolve, reject) {
    resolve(students);
  });
};

/**
 * Delete student by ID
 */
exports.studentsIdDELETE = function (id) {
  return new Promise(function (resolve, reject) {
    const index = students.findIndex(student => student.id === id);
    if (index !== -1) {
      students.splice(index, 1);
      resolve({ message: `Student with id ${id} deleted successfully.` });
    } else {
      reject({ message: `Student with id ${id} not found.` });
    }
  });
};

/**
 * Get student by ID
 */
exports.studentsIdGET = function (id) {
  return new Promise(function (resolve, reject) {
    const student = students.find(student => student.id === id);
    if (student) {
      resolve(student);
    } else {
      reject({ message: `Student with id ${id} not found.` });
    }
  });
};

/**
 * Update a student
 */
exports.studentsIdPUT = function (body, id) {
  return new Promise(function (resolve, reject) {
    const index = students.findIndex(student => student.id === id);
    if (index !== -1) {
      students[index] = { ...students[index], ...body };
      resolve({ message: `Student with id ${id} updated successfully.`, student: students[index] });
    } else {
      reject({ message: `Student with id ${id} not found.` });
    }
  });
};

/**
 * Add a new student
 */
exports.studentsPOST = function (body) {
  return new Promise(function (resolve, reject) {
    if (!body.id) {
      return reject({ message: "Student ID is required in the body." });
    }

    const exists = students.some(student => student.id === body.id);
    if (exists) {
      return reject({ message: `Student with id ${body.id} already exists.` });
    }

    students.push(body);
    resolve({ message: 'Student added successfully.', student: body });
  });
};
