
const fs = require("fs");
const { parse } = require("csv-parse/sync");
const { stringify } = require("csv-stringify/sync");

const {
    validateApplication
} = require("./validation");

const inputPath = "data/original/practice-data.csv";
const outputDirectory = "data/output";

// Create output directory if it doesn't exist
fs.mkdirSync(outputDirectory, { recursive: true });

// Read original CSV
const csvData = fs.readFileSync(inputPath, "utf8");

// Convert CSV into JavaScript objects
const applications = parse(csvData, {
    columns: true,
    skip_empty_lines: true,
    trim: true
});

// Validate every application
const processedApplications = [];
const validationResults = [];

for (const application of applications) {

    const result = validateApplication(application);

    processedApplications.push({
        ...application,
        validation_status: result.valid ? "valid" : "invalid"
    });

    validationResults.push({
        application_id: application.application_id,
        validation_status: result.valid ? "valid" : "invalid",
        errors: result.errors.join("; ") || "None"
    });
}

// Convert results into CSV
const processedCSV = stringify(processedApplications, {
    header: true
});

const validationCSV = stringify(validationResults, {
    header: true
});

// Save output files
fs.writeFileSync(
    `${outputDirectory}/processed-data.csv`,
    processedCSV
);

fs.writeFileSync(
    `${outputDirectory}/data-validation-report.csv`,
    validationCSV
);

// Display summary
const validCount = validationResults.filter(
    item => item.validation_status === "valid"
).length;

const invalidCount = validationResults.length - validCount;

console.log("DATA PROCESSING COMPLETED");
console.log("-------------------------");
console.log("Total applications:", applications.length);
console.log("Valid applications:", validCount);
console.log("Invalid applications:", invalidCount);
console.log("Output files generated:");
console.log("- processed-data.csv");
console.log("- data-validation-report.csv");
