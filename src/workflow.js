
const {
    canTransition
} = require("./permission");

// Update an application's status
function updateApplicationStatus(
    applications,
    applicationId,
    nextStatus,
    reviewerRole
) {
    // Find application
    const application = applications.find(
        app => app.application_id === applicationId
    );

    // Check if application exists
    if (!application) {
        return {
            success: false,
            message: "Application not found."
        };
    }

    // Check permission and transition rules
    const result = canTransition(
        application.status,
        nextStatus,
        reviewerRole
    );

    // Stop if transition is not allowed
    if (!result.allowed) {
        return {
            success: false,
            message: result.message
        };
    }

    // Update application status
    application.status = nextStatus;

    return {
        success: true,
        message: "Application status updated successfully.",
        application
    };
}

module.exports = {
    updateApplicationStatus
};
