# Candidate and Recruiter Workflow

## 1. Overview

This project simulates a recruitment portal with two separate workflow models:

1. Candidate application workflow.
2. Recruiter activity workflow.

Both workflows use role-based transition permissions.

## 2. Candidate Application Workflow

```text
             +-----------+
             |  Pending  |
             +-----------+
                /     \
               v       v
          +--------+ +--------+
          |  Open  | | Closed |
          +--------+ +--------+
              |
              v
          +--------+
          | Closed |
          +--------+
```

### Candidate Transitions

| From | To | Permission |
|---|---|---|
| Pending | Open | Recruiter |
| Pending | Closed | Recruiter |
| Open | Closed | Recruiter |
| Closed | None | No transition |

## 3. Recruiter Workflow

```text
+-----------+       +-----------+
| Available | ----> | Reviewing |
+-----------+       +-----------+
                         |
                         v
                  +-----------------+
                  | Decision Pending|
                  +-----------------+
                         |
                         v
                    +-----------+
                    | Available |
                    +-----------+
```

### Recruiter Transitions

| From | To | Permission |
|---|---|---|
| Available | Reviewing | Recruiter |
| Reviewing | Decision Pending | Recruiter |
| Decision Pending | Available | Recruiter |

These recruiter states are synthetic design examples introduced because the original practice dataset does not contain recruiter activity states.

## 4. Permission Model

| Role | View Applications | Change Candidate State | Change Recruiter State |
|---|---|---|---|
| Recruiter | Yes | Yes | Yes |
| Viewer | Yes | No | No |

## 5. Validation

The automated test suite checks:

- T01: Normal candidate input.
- T02: Missing application ID.
- T03: Viewer permission restriction.
- T04: Valid recruiter transition.
- T05: Invalid recruiter transition.

All five tests passed during the recorded test run.

## 6. Assumptions

- Candidate statuses are taken from the supplied practice data.
- Recruiter states are proposed synthetic workflow states.
- Only recruiters can perform workflow transitions.
- Viewers have read-only access.
- The recruiter workflow is simulated separately from the original candidate records.
