const report = require(
'multiple-cucumber-html-reporter'
);

report.generate({

jsonDir: 'reports',

reportPath: 'reports/html',

pageTitle: 'Playwright BDD Report',

reportName: 'Automation Results',

openReportInBrowser: true
});