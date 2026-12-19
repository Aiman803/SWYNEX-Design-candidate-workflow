# Candidate Application Workflow

## 1. Workflow States

- **Pending:** Application is waiting for review.
- **Open:** Application is active and being processed.
- **Closed:** Application has been completed or closed.

## 2. State Transitions

```text
                 Recruiter
                    |
                    v
              +-----------+
              |  Pending  |
              +-----------+
                /       \
               v         v
          +--------+  +--------+
          |  Open  |  | Closed |
          +--------+  +--------+
              |
              | Recruiter
              v
          +--------+
          | Closed |
          +--------+

Viewer: Read-only access.
Recruiter: Can view and update application status.

Closed applications are treated as terminal states.
```

## 3. Permission Rules

| Reviewer Role | View | Change Status |
|---|---|---|
| Recruiter | Yes | Yes |
| Viewer | Yes | No |

## 4. Workflow Restrictions

- Only recruiters can change application status.
- Pending applications can move to Open or Closed.
- Open applications can move to Closed.
- Closed applications cannot be reopened.

## 5. Assumptions

These workflow rules are proposed for this simulation because the supplied practice dataset does not define exact transition or permission rules.