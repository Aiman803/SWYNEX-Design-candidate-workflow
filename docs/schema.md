
# Candidate Workflow - Data Schema

## 1. Project Overview

This project demonstrates a simulated recruitment
workflow using supplied fictional practice data.

## 2. Input Fields

| Field | Data Type | Description |
|---|---|---|
| application_id | String | Unique application identifier |
| role | String | Application-related fictional role |
| status | String | Current application status |
| submitted_date | String | Application submission date/time |
| reviewer_role | String | Role of the reviewer |

## 3. Allowed Values

### role
- owner
- agent
- requester

### status
- pending
- open
- closed

### reviewer_role
- recruiter
- viewer

## 4. Reviewer Permissions

| Action | recruiter | viewer |
|---|---|---|
| View application | Yes | Yes |
| Change status | Yes | No |
| Close application | Yes | No |

## 5. Proposed State Transitions

| Current State | Next State | Permission |
|---|---|---|
| pending | open | recruiter |
| pending | closed | recruiter |
| open | closed | recruiter |

Closed is treated as a terminal state.

## 6. Assumptions

1. Recruiters can modify application statuses.
2. Viewers have read-only access.
3. The role field is retained as a separate
   application attribute.
4. Closed applications cannot be reopened.
5. Application IDs must be unique.
6. Missing required fields are invalid.
7. Original input files remain unchanged.

## 7. Data Limitations

- Submitted dates contain placeholder values.
- Candidate-specific ownership cannot be verified
  because candidate identity is not supplied.
- Role meanings and transition rules are not
  explicitly defined in the supplied dataset.

## 8. Validation

The project will test:
- Normal input.
- Missing or empty input.
- Constraint violations.
