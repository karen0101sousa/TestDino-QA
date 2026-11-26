const { defineConfig } = require("cypress");

module.exports = defineConfig({
  expose: {
    apiUrl: "https://storedemo-api.testdino.com/api",
  },
  e2e: {
    baseUrl: "https://storedemo.testdino.com",
    screenshotOnRunFailure: false,
    viewportWidth: 1280,
    viewportHeight: 720,
  },
});
