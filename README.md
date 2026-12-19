# SWYNEX – Candidate Workflow Design

## Project Overview

This project demonstrates a basic candidate application workflow using JavaScript and CSV data. It includes application validation, role-based permissions, status transitions, and data-processing reports.

## Project Structure

```text
SWYNEX-Design-candidate-workflow/
│
├── data/
│   ├── original/
│   └── output/
│
├── src/
│   ├── index.js
│   ├── workflow.js
│   ├── permission.js
│   └── validation.js
│
├── tests/
│   └── test.js
│
├── docs/
│   ├── schema.md
│   └── workflow.md
│
├── README.md
├── package.json
└── package-lock.json
```

## Features

- Reads application records from CSV.
- Validates required fields and data constraints.
- Checks application status transitions.
- Implements recruiter and viewer permissions.
- Generates processed data and validation reports.
- Includes automated test cases.

## Workflow Rules

- Pending applications can move to Open or Closed.
- Open applications can move to Closed.
- Closed applications are terminal.
- Recruiters can view and update application statuses.
- Viewers have read-only access.

These rules are proposed assumptions for this workflow simulation.

## Requirements

- Node.js
- npm

## Installation

Install the required dependencies:

```bash
npm install
```

## Running the Project

Run the data-processing script:

```bash
npm start
```

This generates:

- `data/output/processed-data.csv`
- `data/output/data-validation-report.csv`

## Running Tests

Execute the automated tests:

```bash
npm test
```

The test suite covers:

1. Normal input.
2. Missing or empty input.
3. Unauthorized status change.

## Validation Results

The test suite successfully passed all three test cases (3/3).

The supplied practice dataset contains 24 records. All 24 records fail date validation because their submitted dates are placeholders rather than valid ISO date/time values. The original dataset is preserved.

## Assumptions and Limitations

- Reviewer permissions are based on the `reviewer_role` field.
- Recruiters can update statuses; viewers cannot.
- Candidate-specific ownership cannot be checked because the dataset does not contain candidate identity information.
- The workflow is a simulation and does not include a database, authentication system, or user interface.

## Reproducibility

The project can be reproduced by installing dependencies, running `npm start`, and running `npm test` from the project directory.