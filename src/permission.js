
const candidateTransitions = {
    pending: ["open", "closed"],
    open: ["closed"],
    closed: []
};

const recruiterTransitions = {
    available: ["reviewing"],
    reviewing: ["decision_pending"],
    decision_pending: ["available"]
};

// Check application viewing permission
function canViewApplication(reviewerRole) {
    return ["recruiter", "viewer"].includes(reviewerRole);
}

// Check candidate status update permission
function canChangeStatus(reviewerRole) {
    return reviewerRole === "recruiter";
}

// Check candidate state transition
function canTransition(currentStatus, nextStatus, reviewerRole) {
    if (!canChangeStatus(reviewerRole)) {
        return {
            allowed: false,
            message: "Permission denied: Only recruiters can change candidate status."
        };
    }

    if (!candidateTransitions[currentStatus]) {
        return {
            allowed: false,
            message: "Invalid current candidate status."
        };
    }

    if (!candidateTransitions[currentStatus].includes(nextStatus)) {
        return {
            allowed: false,
            message: "Candidate transition not allowed."
        };
    }

    return {
        allowed: true,
        message: "Candidate status transition successful."
    };
}

// Check recruiter state transition
function canTransitionRecruiterState(currentState, nextState, reviewerRole) {
    if (reviewerRole !== "recruiter") {
        return {
            allowed: false,
            message: "Permission denied: Only recruiters can change recruiter state."
        };
    }

    if (!recruiterTransitions[currentState]) {
        return {
            allowed: false,
            message: "Invalid current recruiter state."
        };
    }

    if (!recruiterTransitions[currentState].includes(nextState)) {
        return {
            allowed: false,
            message: "Recruiter state transition not allowed."
        };
    }

    return {
        allowed: true,
        message: "Recruiter state transition successful."
    };
}

module.exports = {
    canViewApplication,
    canChangeStatus,
    canTransition,
    canTransitionRecruiterState
};
