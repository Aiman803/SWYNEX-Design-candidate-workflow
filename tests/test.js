
const {
    validateApplication
} = require("../src/validation");

const {
    updateApplicationStatus
} = require("../src/workflow");

// Helper function to display test results
function runTest(testId, testName, testFunction) {
    try {
        const result = testFunction();

        console.log(`\n${testId}: ${testName}`);
        console.log("Expected:", result.expected);
        console.log("Observed:", result.observed);
        console.log("Result:", result.passed ? "PASS" : "FAIL");

        return result.passed;
    } catch (error) {
        console.log(`\n${testId}: ${testName}`);
        console.log("ERROR:", error.message);
        console.log("Result: FAIL");

        return false;
    }
}

// Sample valid application for testing
const validApplication = {
    application_id: "APPLICATION-0025",
    role: "owner",
    status: "pending",
    submitted_date: "2026-12-19T10:00:00Z",
    reviewer_role: "recruiter"
};

let passedTests = 0;
let totalTests = 3;

// T01: Normal input
if (runTest("T01", "Normal input", () => {
    const validation = validateApplication(validApplication);

    const applications = [{ ...validApplication }];

    const workflowResult = updateApplicationStatus(
        applications,
        "APPLICATION-0025",
        "open",
        "recruiter"
    );

    const passed =
        validation.valid === true &&
        workflowResult.success === true &&
        applications[0].status === "open";

    return {
        expected: "Valid input and successful status update",
        observed: passed
            ? "Validation passed; status changed to open"
            : "Validation or status update failed",
        passed
    };
})) {
    passedTests++;
}

// T02: Missing or empty input
if (runTest("T02", "Missing or empty input", () => {
    const incompleteApplication = {
        ...validApplication,
        application_id: ""
    };

    const result = validateApplication(incompleteApplication);

    const passed =
        result.valid === false &&
        result.errors.some(error =>
            error.includes("application_id is required")
        );

    return {
        expected: "Missing application ID rejected",
        observed: passed
            ? "Validation rejected missing application ID"
            : "Missing application ID was not rejected",
        passed
    };
})) {
    passedTests++;
}

// T03: Constraint violation
if (runTest("T03", "Constraint violation", () => {
    const applications = [{ ...validApplication }];

    const result = updateApplicationStatus(
        applications,
        "APPLICATION-0025",
        "open",
        "viewer"
    );

    const passed =
        result.success === false &&
        applications[0].status === "pending";

    return {
        expected: "Viewer must not change application status",
        observed: passed
            ? "Unauthorized transition rejected; status unchanged"
            : "Unauthorized transition was not correctly rejected",
        passed
    };
})) {
    passedTests++;
}

// Final summary
console.log("\n----------------------------");
console.log(`Tests passed: ${passedTests}/${totalTests}`);
console.log("----------------------------");

if (passedTests !== totalTests) {
    process.exitCode = 1;
}
