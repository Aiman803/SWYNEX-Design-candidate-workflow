# Candidate Workflow – Data Schema

## 1. Project Overview

This project demonstrates a simulated recruitment workflow using fictional practice data. It models candidate application states, recruiter workflow states, and transition permissions.

## 2. Original Input Fields

The supplied `practice-data.csv` contains the following fields:

| Field | Description |
|---|---|
| application_id | Unique application identifier |
| role | Application role (owner, agent, requester) |
| status | Current application status |
| submitted_date | Application submission date |
| reviewer_role | Role of the reviewer (recruiter or viewer) |

## 3. Candidate State Model

Candidate application states:

- **Pending:** Application is waiting for review.
- **Open:** Application is active and under processing.
- **Closed:** Application has been closed.

### Candidate Transitions

| Current State | Next State | Permission |
|---|---|---|
| Pending | Open | Recruiter |
| Pending | Closed | Recruiter |
| Open | Closed | Recruiter |
| Closed | None | No transition allowed |

## 4. Recruiter State Model

The recruiter workflow uses the following proposed states:

- **Available:** Recruiter is available to process an application.
- **Reviewing:** Recruiter is reviewing an application.
- **Decision Pending:** Review is complete and a decision is awaited.

### Recruiter Transitions

| Current State | Next State | Permission |
|---|---|---|
| Available | Reviewing | Recruiter |
| Reviewing | Decision Pending | Recruiter |
| Decision Pending | Available | Recruiter |

These recruiter states are additional synthetic design examples. They are not present in the supplied CSV.

## 5. Role-Based Permissions

| Reviewer Role | View Applications | Change Candidate Status | Change Recruiter State |
|---|---|---|---|
| Recruiter | Yes | Yes | Yes |
| Viewer | Yes | No | No |

## 6. Validation Rules

- All original input fields are required.
- Application IDs must follow the format `APPLICATION-0001`.
- Application roles must be owner, agent, or requester.
- Candidate statuses must be pending, open, or closed.
- Reviewer roles must be recruiter or viewer.
- Submitted dates must follow ISO 8601 date/time format.
- Only permitted state transitions are accepted.

## 7. Assumptions

- Recruiter permissions are determined by the `reviewer_role` field.
- Recruiters can update application status; viewers have read-only access.
- Recruiter workflow states are proposed for simulation because the original dataset does not contain recruiter-state information.
- The recruiter state examples are synthetic and are not additional real user records.
- No candidate-specific ownership checks are possible because candidate identity information is not supplied.

## 8. Limitations

- The project uses CSV files rather than a production database.
- It does not implement real authentication or user accounts.
- Recruiter state changes are simulated.
- The supplied date placeholders are invalid ISO date/time values and are retained in the original input.

