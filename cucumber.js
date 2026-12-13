module.exports = {
  default: {
    require: [
      "src/stepDefinitions/*.ts",
      "src/hooks/*.ts"
    ],
    requireModule: ["ts-node/register"],
    format: [
      "progress",
      "json:reports/cucumber-report.json"
    ],
    paths: [
      //"features/*.feature"
      "progress",
      "json:reports/cucumber-report.json"
    ],
    paths: [
    "features/*.feature"
]
    //publishQuiet: true
  }
};