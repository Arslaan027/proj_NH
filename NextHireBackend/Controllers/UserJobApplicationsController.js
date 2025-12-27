const asyncHandler = require("../UtilityFunction/asyncHandler");
const UserJobApplicationsServices = require("../QueryClasses/UserJobApplicationsServices");
const NotificationServices = require("../QueryClasses/NotificationServices");
// Add new job application
const addApplication = asyncHandler(async (req, res) => {
  const { JobId, UserId, Status } = req.body;
  const result = await UserJobApplicationsServices.addApplication({ JobId, UserId, Status });

  if (result && result.affectedRows > 0) {
    const io = req.app.get("io");
    const message = `New application submitted by User ID: ${UserId} for Job ID: ${JobId}`;

    io.emit("newApplication", { message, data: { JobId, UserId, Status } });
    await NotificationServices.createNotification("Application", message);

    return res.status(201).json({
      success: true,
      message: "Application submitted successfully",
    });
  }

  res.status(500).json({ success: false, message: "Failed to submit application" });
});


// Get all applications
const getAllApplications = asyncHandler(async (req, res) => {
  const { limit, offset } = req.query;
  const applications = await UserJobApplicationsServices.getAllApplications(
    Number(limit) || 50,
    Number(offset) || 0
  );
  res.status(200).json({ success: true, data: applications });
});

// Get applications by user
const getApplicationsByUser = asyncHandler(async (req, res) => {
  const { UserId } = req.params;
  const applications = await UserJobApplicationsServices.getApplicationsByUser(UserId);
  res.status(200).json({ success: true, data: applications });
});

// Get applications by job
const getApplicationsByJob = asyncHandler(async (req, res) => {
  const { JobId } = req.params;
const applications = await UserJobApplicationsServices.getApplicationsByJob(JobId);

const formatted = applications.map(app => ({
  id: app.id,
  JobId: app.JobId,
  ApplicationDate: app.ApplicationDate,
  Status: app.Status,
  user: {
    UserId: app.UserId,
    Name: app.Name,
    Email: app.Email,
    PhoneNumber: app.PhoneNumber,
    Resume: app.Resume,
    JobProfile: app.JobProfile,
    Experience : app.yearOfExp,
    Applied : app.createdAt,
  }
}));

res.status(200).json({ success: true, data: formatted });
});

// Update application status
const updateApplicationStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { Status } = req.body;

  const result = await UserJobApplicationsServices.updateApplicationStatus(id, Status);

  if (result && result.affectedRows > 0) {
    return res.status(200).json({ success: true, message: "Status updated successfully" });
  }

  res.status(400).json({ success: false, message: "Failed to update status" });
});

// Delete application
const deleteApplication = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const result = await UserJobApplicationsServices.deleteApplication(id);

  if (result && result.affectedRows > 0) {
    return res.status(200).json({ success: true, message: "Application deleted successfully" });
  }

  res.status(400).json({ success: false, message: "Failed to delete application" });
});


//==> Apply for a job
const applyForJob = asyncHandler(async (req, res) => {
  const { JobId, UserId } = req.body;

  // Optional: check if user already applied
  const existingApps = await UserJobApplicationsServices.getApplicationsByUser(UserId);
  const alreadyApplied = existingApps.some(app => app.JobId === JobId);

  if (alreadyApplied) {
    return res.status(409).json({
      success: false,
      message: "You have already applied for this job",
    });
  }

  const result = await UserJobApplicationsServices.addApplication({ JobId, UserId, Status: "Pending" });

  if (result && result.affectedRows > 0) {
    const io = req.app.get("io");
    const message = `User ID ${UserId} applied for Job ID ${JobId}`;

    // 🔹 Emit real-time event
    io.emit("newApplication", { message, data: { JobId, UserId, Status: "Pending" } });

    // 🔹 Save notification in DB
    await NotificationServices.createNotification("Application", message);

    return res.status(201).json({
      success: true,
      message: "Job applied successfully",
    });
  }

  res.status(500).json({ success: false, message: "Failed to apply for job" });
});

module.exports = {
  addApplication,
  getAllApplications,
  getApplicationsByUser,
  getApplicationsByJob,
  updateApplicationStatus,
  deleteApplication,
  applyForJob
};
