
const {
    canTransition,
    canTransitionRecruiterState
} = require("./permission");

// Update candidate application status
function updateApplicationStatus(
    applications,
    applicationId,
    nextStatus,
    reviewerRole
) {
    const application = applications.find(
        app => app.application_id === applicationId
    );

    if (!application) {
        return {
            success: false,
            message: "Application not found."
        };
    }

    const result = canTransition(
        application.status,
        nextStatus,
        reviewerRole
    );

    if (!result.allowed) {
        return {
            success: false,
            message: result.message
        };
    }

    application.status = nextStatus;

    return {
        success: true,
        message: result.message,
        application
    };
}

// Update recruiter workflow state
function updateRecruiterState(
    currentState,
    nextState,
    reviewerRole
) {
    const result = canTransitionRecruiterState(
        currentState,
        nextState,
        reviewerRole
    );

    if (!result.allowed) {
        return {
            success: false,
            message: result.message,
            currentState
        };
    }

    return {
        success: true,
        message: result.message,
        currentState: nextState
    };
}

module.exports = {
    updateApplicationStatus,
    updateRecruiterState
};
