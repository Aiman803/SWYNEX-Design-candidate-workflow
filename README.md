# SWYNEX – Candidate Workflow Design

## 1. Project Overview

This project demonstrates a simulated recruitment portal workflow using JavaScript and fictional practice data.

It models two workflows:

- Candidate application states and transitions.
- Recruiter activity states and transitions.

It also includes role-based permissions, input validation, automated testing, and CSV processing.

## 2. Project Structure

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
│   ├── workflow.md
│   └── evidence/
│
├── README.md
├── package.json
└── package-lock.json
```

## 3. Tools and Technologies

- JavaScript (Node.js)
- CSV input and output
- csv-parse
- csv-stringify
- Git and GitHub
- Visual Studio Code

## 4. Workflow Design

### Candidate States

- Pending
- Open
- Closed

Permitted transitions:

- Pending → Open
- Pending → Closed
- Open → Closed

Closed is a terminal state.

### Recruiter States

- Available
- Reviewing
- Decision Pending

Permitted transitions:

- Available → Reviewing
- Reviewing → Decision Pending
- Decision Pending → Available

These recruiter states are proposed synthetic design examples, not fields in the supplied practice data.

## 5. Permission Rules

| Role | View Applications | Change Candidate State | Change Recruiter State |
|---|---|---|---|
| Recruiter | Yes | Yes | Yes |
| Viewer | Yes | No | No |

## 6. Input and Output

The original practice data is stored in `data/original/`.

The processing script:

1. Reads the original CSV.
2. Validates application records.
3. Identifies valid and invalid records.
4. Generates processed application data.
5. Generates a validation report.

Generated files are stored in `data/output/`.

The original input files are preserved.

## 7. Validation and Testing

Five automated test cases are included:

| Test | Description |
|---|---|
| T01 | Normal candidate input |
| T02 | Missing application ID |
| T03 | Viewer permission restriction |
| T04 | Valid recruiter transition |
| T05 | Invalid recruiter transition |

**Recorded test result: 5/5 passed.**

Test evidence is stored in `docs/evidence/`.

The supplied practice dataset contains 24 records. All 24 fail date validation because their submitted dates are placeholders rather than valid ISO date/time values. The original data has not been modified.

## 8. Installation and Setup

Requirements:

- Node.js
- npm

Install dependencies:

```bash
npm install
```

## 9. Running the Project

Run data processing:

```bash
npm start
```

Run automated tests:

```bash
npm test
```

## 10. Assumptions

- Recruiter permissions are determined by the `reviewer_role` field.
- Recruiters can update workflow states.
- Viewers have read-only access.
- Recruiter activity states are proposed synthetic examples.
- Candidate ownership cannot be verified because candidate identity information is not supplied.

## 11. Limitations

- The project uses CSV files rather than a production database.
- It does not implement real authentication or a user interface.
- Recruiter activity is simulated separately.
- The supplied date placeholders are invalid and have not been replaced with invented dates.

## 12. Reproducibility

A reviewer can reproduce the project by:

1. Installing Node.js.
2. Cloning the repository.
3. Running `npm install`.
4. Running `npm start`.
5. Running `npm test`.
6. Reviewing the generated CSV files and test evidence.

All practice inputs are fictional and intended for learning and simulation only.