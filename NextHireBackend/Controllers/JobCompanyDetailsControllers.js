const asyncHandler = require("../UtilityFunction/asyncHandler");
const JobCompanyServices = require("../QueryClasses/JobCompanyDetailsServices");
const jwt = require("jsonwebtoken");
const NotificationServices = require("../QueryClasses/NotificationServices");

//==> Controller to add job
const addJob = asyncHandler(async (req, res) => {
  const jobData = req.body;
  await JobCompanyServices.addJob(jobData);

  const io = req.app.get("io");
  const message = `New job posted at ${jobData.CompanyName}`;

  io.emit("newJob", { message, data: jobData });
  await NotificationServices.createNotification("Job", message);

  const payload = {
    company: { name: jobData.CompanyName, location: jobData.CompanyLocation },
    poster: { name: jobData.PostersName, email: jobData.PostersContactEmail, phone: jobData.PostersContactNumber },
  };

  const token = jwt.sign(payload, process.env.JWT_SECRET || "fallback-secret");

  res.status(201).json({
    success: true,
    message: "Job added successfully!",
    createdAt: new Date(),
    token,
  });
});



//==> Get all jobs
const getAllJobs = asyncHandler(async (req, res) => {
  const jobs = await JobCompanyServices.getAllJobs();
  res.status(200).json({ success: true, listLength: jobs.length, data: jobs });
});

//==> Get active jobs
const getActiveJobs = asyncHandler(async (req, res) => {
  const jobs = await JobCompanyServices.getJobsByStatus(true);
  res.status(200).json({ success: true, listLength: jobs.length, data: jobs });
});

//==> Get inactive jobs
const getInactiveJobs = asyncHandler(async (req, res) => {
  const jobs = await JobCompanyServices.getJobsByStatus(false);
  res.status(200).json({ success: true, listLength: jobs.length, data: jobs });
});

//==> Filter jobs by company name, location, or title
const filterJobs = asyncHandler(async (req, res) => {
  const { companyName, location, title } = req.query; // query params
  const jobs = await JobCompanyServices.filterJobs({
    companyName,
    location,
    title,
  });
  res.status(200).json({ success: true, listLength: jobs.length, data: jobs });
});

//==> Activate a job
const activateJob = asyncHandler(async (req, res) => {
  const { JobId } = req.params;

  await JobCompanyServices.activateJob(JobId);

  res.status(200).json({
    success: true,
    message: "Job activated successfully!",
  });
});

//==> Update job info (except IsActive)
const updateJob = asyncHandler(async (req, res) => {
  const { JobId } = req.params;
  const jobData = req.body;

  // Prevent changing IsActive
  delete jobData.IsActive;

  await JobCompanyServices.updateJob(JobId, jobData);

  res.status(200).json({
    success: true,
    message: "Job updated successfully!",
  });
});

//==> Soft delete job
const softDeleteJob = asyncHandler(async (req, res) => {
  const { JobId } = req.params;

  await JobCompanyServices.softDeleteJob(JobId);

  res.status(200).json({
    success: true,
    message: "Job soft-deleted successfully!",
  });
});

//==> Restore job
const restoreJob = asyncHandler(async (req, res) => {
  const { JobId } = req.params;

  await JobCompanyServices.restoreJob(JobId);

  res.status(200).json({
    success: true,
    message: "Job restored successfully!",
  });
});

//==> Get all companies (non-deleted)
const getCompanies = asyncHandler(async (req, res) => {
  const companies = await JobCompanyServices.getAllCompanies();
  res.status(200).json({
    success: true,
    totalCompanies: companies.length,
    data: companies,
  });
});

//==> Blacklist a company
const blacklistCompany = asyncHandler(async (req, res) => {
  const { companyName } = req.params;

  await JobCompanyServices.updateBlacklistStatus(companyName, true);

  res.status(200).json({
    success: true,
    message: `All entries of company "${companyName}" have been blacklisted.`,
  });
});

//==> Unblacklist a company
const unblacklistCompany = asyncHandler(async (req, res) => {
  const { companyName } = req.params;

  await JobCompanyServices.updateBlacklistStatus(companyName, false);

  res.status(200).json({
    success: true,
    message: `All entries of company "${companyName}" have been unblacklisted.`,
  });
});

// ==> Deactivate a job
const deactivateJob = asyncHandler(async (req, res) => {
  const { JobId } = req.params;

  await JobCompanyServices.deactivateJob(JobId); // sets IsActive = false

  res.status(200).json({
    success: true,
    message: `Job ${JobId} has been deactivated.`,
  });
});

// ==> Get unique job locations
const getUniqueJobLocations = asyncHandler(async (req, res) => {
  const locations = await JobCompanyServices.getUniqueJobLocations();

  // Map the query result to an array of location strings
  const locationList = locations.map((loc) => loc.JobLocation);

  res.status(200).json({
    success: true,
    totalLocations: locationList.length,
    data: locationList,
  });
});


module.exports = {
  addJob,
  getAllJobs,
  softDeleteJob,
  restoreJob,
  getActiveJobs,
  getInactiveJobs,
  filterJobs,
  activateJob,
  updateJob,
  getCompanies,
  blacklistCompany,
  unblacklistCompany,
  deactivateJob,
  getUniqueJobLocations
};
