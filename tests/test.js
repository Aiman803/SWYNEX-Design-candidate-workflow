
const { validateApplication } = require("../src/validation");

const {
    updateApplicationStatus,
    updateRecruiterState
} = require("../src/workflow");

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

const validApplication = {
    application_id: "APPLICATION-0025",
    role: "owner",
    status: "pending",
    submitted_date: "2026-12-19T10:00:00Z",
    reviewer_role: "recruiter"
};

let passedTests = 0;
const totalTests = 5;

function recordTest(id, name, testFunction) {
    if (runTest(id, name, testFunction)) {
        passedTests++;
    }
}

// T01: Normal candidate input
recordTest("T01", "Normal candidate input", () => {
    const validation = validateApplication(validApplication);
    const applications = [{ ...validApplication }];

    const result = updateApplicationStatus(
        applications,
        "APPLICATION-0025",
        "open",
        "recruiter"
    );

    const passed =
        validation.valid &&
        result.success &&
        applications[0].status === "open";

    return {
        expected: "Valid input and successful candidate transition",
        observed: passed
            ? "Validation passed; Pending changed to Open"
            : "Candidate validation or transition failed",
        passed
    };
});

// T02: Missing input
recordTest("T02", "Missing application ID", () => {
    const incompleteApplication = {
        ...validApplication,
        application_id: ""
    };

    const result = validateApplication(incompleteApplication);

    const passed =
        !result.valid &&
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
});

// T03: Viewer permission
recordTest("T03", "Viewer cannot update candidate status", () => {
    const applications = [{ ...validApplication }];

    const result = updateApplicationStatus(
        applications,
        "APPLICATION-0025",
        "open",
        "viewer"
    );

    const passed =
        !result.success &&
        applications[0].status === "pending";

    return {
        expected: "Viewer must not change candidate status",
        observed: passed
            ? "Unauthorized transition rejected; status unchanged"
            : "Viewer permission restriction failed",
        passed
    };
});

// T04: Valid recruiter transition
recordTest("T04", "Valid recruiter state transition", () => {
    const result = updateRecruiterState(
        "available",
        "reviewing",
        "recruiter"
    );

    const passed =
        result.success &&
        result.currentState === "reviewing";

    return {
        expected: "Recruiter can move from Available to Reviewing",
        observed: passed
            ? "Recruiter state changed to Reviewing"
            : "Recruiter transition failed",
        passed
    };
});

// T05: Invalid recruiter transition
recordTest("T05", "Invalid recruiter state transition", () => {
    const result = updateRecruiterState(
        "available",
        "decision_pending",
        "recruiter"
    );

    const passed =
        !result.success &&
        result.currentState === "available";

    return {
        expected: "Available cannot move directly to Decision Pending",
        observed: passed
            ? "Invalid transition rejected; state unchanged"
            : "Invalid recruiter transition was accepted",
        passed
    };
});

console.log("\n----------------------------");
console.log(`Tests passed: ${passedTests}/${totalTests}`);
console.log("----------------------------");

if (passedTests !== totalTests) {
    process.exitCode = 1;
}
