const express = require("express");
const router = express.Router();
const {
  addJob,
  getAllJobs,
  getActiveJobs,
  getInactiveJobs,
  filterJobs,
  activateJob,
  updateJob,
  softDeleteJob,
  restoreJob,
  getCompanies,
  blacklistCompany,
  unblacklistCompany,
  deactivateJob,
  getUniqueJobLocations,
} = require("../Controllers/JobCompanyDetailsControllers");
const adminAuth = require("../Middlewares/adminAuth");

//==> POST -> Add a new job
router.post("/jcr/job-company-details", addJob);

//==> GET -> Retrieve all jobs
router.get("/jcr/jobs-all", getAllJobs);

//==> GET -> Retrieve only active jobs
router.get("/jcr/jobs-active", getActiveJobs);

//==> GET -> Retrieve only inactive jobs
router.get("/jcr/jobs-inactive", getInactiveJobs);

//==> GET -> Filter jobs by company name, location, or title
router.get("/jcr/jobs-filter", filterJobs);

//==> PUT -> Activate a job (requires admin authentication)
router.put("/jcr/activate/:JobId", activateJob);
//==> PUT -> Activate a job (requires admin authentication)
router.put("/jcr/deactive/:JobId", deactivateJob);

//==> PUT -> Update job information (except status)
router.put("/jcr/update/:JobId", updateJob);

//==> PUT -> Soft delete a job (sets IsDeleted = true)
router.put("/jcr/delete/:JobId", softDeleteJob);

//==> PUT -> Restore a soft-deleted job (sets IsDeleted = false)
router.put("/jcr/restore/:JobId", restoreJob);

router.get("/jcr/companies_data", getCompanies);

//==> PUT -> Blacklist a company
router.put("/jcr/blacklist/:companyName", blacklistCompany);

//==> PUT -> Unblacklist a company
router.put("/jcr/unblacklist/:companyName", unblacklistCompany);


router.get("/jcr/job_locations", getUniqueJobLocations);

  

module.exports = router;
