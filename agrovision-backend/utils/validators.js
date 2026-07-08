const fs = require("fs");

/**
 * Convert an image file to base64 encoding
 * @param {string} filePath - Path to the image file
 * @returns {string} Base64 encoded image data
 */
function imageToBase64(filePath) {
  const imageBuffer = fs.readFileSync(filePath);
  return imageBuffer.toString("base64");
}

/**
 * Validate that a numeric value is within the specified range
 * @param {any} value - Value to validate
 * @param {string} fieldName - Name of the field being validated
 * @param {number} min - Minimum allowed value
 * @param {number} max - Maximum allowed value
 * @throws {Error} If validation fails
 */
function validateNumeric(value, fieldName, min, max) {
  const num = parseFloat(value);
  if (isNaN(num)) {
    throw new Error(`${fieldName} must be a valid number`);
  }
  if (num < min || num > max) {
    throw new Error(`${fieldName} must be between ${min} and ${max}`);
  }
  return num;
}

/**
 * Validate that a required field is present and not empty
 * @param {any} value - Value to validate
 * @param {string} fieldName - Name of the field being validated
 * @throws {Error} If validation fails
 */
function validateRequired(value, fieldName) {
  if (value === undefined || value === null || value === "") {
    throw new Error(`${fieldName} is required`);
  }
  return value;
}

/**
 * Validate that a value is one of the allowed enum values
 * @param {any} value - Value to validate
 * @param {string} fieldName - Name of the field being validated
 * @param {Array} allowedValues - Array of allowed values
 * @throws {Error} If validation fails
 */
function validateEnum(value, fieldName, allowedValues) {
  if (!allowedValues.includes(value)) {
    throw new Error(`${fieldName} must be one of: ${allowedValues.join(", ")}`);
  }
  return value;
}

module.exports = {
  imageToBase64,
  validateNumeric,
  validateRequired,
  validateEnum,
};
