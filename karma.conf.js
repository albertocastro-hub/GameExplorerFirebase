
const path = require('path')

process.env.CHROME_BIN =
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'

module.exports = function (config) {
  config.set({
    basePath: '',

    frameworks: ['jasmine'],

    files: [
      'dist-tests/reading.reducer.spec.js',
    ],

    reporters: [
      'progress',
      'junit',
    ],

    junitReporter: {
      outputDir: 'reports',
      outputFile: 'junit.xml',
      useBrowserName: false,
      nameFormatter: function (browser, result) {
        return result.description
      },
      classNameFormatter: function (browser, result) {
        return result.suite.join('.')
      },
    },

    browsers: ['EdgeHeadless'],

    customLaunchers: {
      EdgeHeadless: {
        base: 'ChromeHeadless',
        flags: [
          '--headless',
          '--disable-gpu',
          '--no-sandbox',
          '--disable-dev-shm-usage',
        ],
      },
    },

    singleRun: true,

    restartOnFileChange: false,

    plugins: [
      require('karma-jasmine'),
      require('karma-chrome-launcher'),
      require('karma-junit-reporter'),
    ],
  })
}
