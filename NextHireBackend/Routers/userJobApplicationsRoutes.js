const express = require("express");
const router = express.Router();
const UserJobApplicationsController = require("../Controllers/UserJobApplicationsController");

//==> Add new application
router.post("/uja/", UserJobApplicationsController.addApplication);

//==> Get all applications (with optional limit & offset)
router.get("/uja/", UserJobApplicationsController.getAllApplications);

//==> Get applications by user
router.get("/uja/user/:UserId", UserJobApplicationsController.getApplicationsByUser);

//==> Get applications by job
router.get("/uja/job/:JobId", UserJobApplicationsController.getApplicationsByJob);

//==> Update application status
router.put("/uja/:id/status", UserJobApplicationsController.updateApplicationStatus);

//==> Delete application
router.delete("/uja/:id", UserJobApplicationsController.deleteApplication);

router.post("/uja/apply", UserJobApplicationsController.applyForJob);

module.exports = router;