
const allowedRoles = ["owner", "agent", "requester"];

const allowedStatuses = ["pending", "open", "closed"];

const allowedReviewerRoles = ["recruiter", "viewer"];

const requiredFields = [
    "application_id",
    "role",
    "status",
    "submitted_date",
    "reviewer_role"
];

function validateApplication(application) {

    const errors = [];

    // Check missing fields
    for (const field of requiredFields) {
        if (
            application[field] === undefined ||
            application[field] === null ||
            String(application[field]).trim() === ""
        ) {
            errors.push(`${field} is required.`);
        }
    }

    // Stop further checks if required fields are missing
    if (errors.length > 0) {
        return {
            valid: false,
            errors
        };
    }

    // Validate application ID
    if (!/^APPLICATION-\d{4}$/.test(application.application_id)) {
        errors.push("Invalid application ID.");
    }

    // Validate application role
    if (!allowedRoles.includes(application.role)) {
        errors.push("Invalid application role.");
    }

    // Validate status
    if (!allowedStatuses.includes(application.status)) {
        errors.push("Invalid application status.");
    }

    // Validate reviewer role
    if (!allowedReviewerRoles.includes(application.reviewer_role)) {
        errors.push("Invalid reviewer role.");
    }

    // Validate ISO date/time
    const date = new Date(application.submitted_date);

    if (
        Number.isNaN(date.getTime()) ||
        !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(application.submitted_date)
    ) {
        errors.push("Invalid submitted date. Expected ISO date/time.");
    }

    return {
        valid: errors.length === 0,
        errors
    };
}

module.exports = {
    validateApplication
};
