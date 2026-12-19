
// Allowed status transitions
const allowedTransitions = {
    pending: ["open", "closed"],
    open: ["closed"],
    closed: []
};

// Check whether a reviewer can view an application
function canViewApplication(reviewerRole) {
    return ["recruiter", "viewer"].includes(reviewerRole);
}

// Check whether a reviewer can change application status
function canChangeStatus(reviewerRole) {
    return reviewerRole === "recruiter";
}

// Check whether a status transition is allowed
function canTransition(currentStatus, nextStatus, reviewerRole) {

    // Check reviewer permission
    if (!canChangeStatus(reviewerRole)) {
        return {
            allowed: false,
            message: "Permission denied: Only recruiters can change status."
        };
    }

    // Check whether current status exists
    if (!allowedTransitions[currentStatus]) {
        return {
            allowed: false,
            message: "Invalid current status."
        };
    }

    // Check whether the transition is permitted
    if (!allowedTransitions[currentStatus].includes(nextStatus)) {
        return {
            allowed: false,
            message: `Transition from ${currentStatus} to ${nextStatus} is not allowed.`
        };
    }

    return {
        allowed: true,
        message: "Status transition successful."
    };
}

// Export functions for other files
module.exports = {
    canViewApplication,
    canChangeStatus,
    canTransition
};
