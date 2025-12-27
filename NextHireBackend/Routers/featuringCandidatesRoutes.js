const express = require("express");
const router = express.Router();
const upload = require("../Middlewares/uploadMulter"); 
const FeaturingCandidatesController = require("../Controllers/FeaturingCandidatesController");

router.post("/fcc/",upload.single("Resume"), FeaturingCandidatesController.addCandidate);
router.get("/fcc/", FeaturingCandidatesController.getAllCandidates);
router.get("/fcc/:id", FeaturingCandidatesController.getCandidateById);
router.put("/fcc/:id", FeaturingCandidatesController.updateCandidate);
router.delete("/fcc/:id", FeaturingCandidatesController.deleteCandidate);

module.exports = router;
