import { ExtentReports, ExtentTest } from "extentreports";

export class ExtentManager {

    private static extent: ExtentReports;
    private static test: ExtentTest;

    public static createInstance(): ExtentReports {

        if (!this.extent) {

            this.extent = new ExtentReports();

            this.extent.attachReporter(new (require("extentreports")).ExtentSparkReporter("reports/ExtentReport.html" ));
        }

        return this.extent;
    }

    public static createTest(name: string) {
        this.test = this.extent.createTest(name);
        return this.test;
    }

    public static getTest() {
        return this.test;
    }
}