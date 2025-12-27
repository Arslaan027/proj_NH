const asyncHandler = require("../UtilityFunction/asyncHandler");
const FeaturingCandidatesService = require("../QueryClasses/FeaturingCandidatesService");
const NotificationServices = require("../QueryClasses/NotificationServices");

//==>  Add new candidate
// const addCandidate = asyncHandler(async (req, res) => {
//   const result = await FeaturingCandidatesService.addCandidate(req.body);

//   if (result && result.affectedRows > 0) {
//     return res.status(201).json({
//       success: true,
//       message: "Candidate submitted successfully",
//     });
//   }

//   res.status(500).json({ success: false, message: "Failed to submit candidate" });
// });


const addCandidate = asyncHandler(async (req, res) => {
  try {
    const candidateData = { ...req.body };

    if (req.file && req.file.location) {
      candidateData.resume_url = req.file.location;
    }

    const result = await FeaturingCandidatesService.addCandidate(candidateData);

    if (result && result.affectedRows > 0) {
      const io = req.app.get("io");

      const message = `New candidate submitted: ${candidateData.name || "Unknown"}`;

      // 🔹 Emit real-time socket event
      io.emit("newCandidate", { message, data: candidateData });

      // 🔹 Save notification in DB
      await NotificationServices.createNotification("Candidate", message);

      return res.status(201).json({
        success: true,
        message: "Candidate submitted successfully",
      });
    }

    res.status(500).json({ success: false, message: "Failed to submit candidate" });
  } catch (error) {
    console.error("Add Candidate Error:", error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
});


//==>  Get all candidates
const getAllCandidates = asyncHandler(async (req, res) => {
  const { limit, offset } = req.query;
  const candidates = await FeaturingCandidatesService.getAllCandidates(
    Number(limit) || 50,
    Number(offset) || 0
  );
  res.status(200).json({ success: true, data: candidates });
});

//==>  Get candidate by ID
const getCandidateById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const candidate = await FeaturingCandidatesService.getCandidateById(id);

  if (!candidate.length) {
    return res.status(404).json({ success: false, message: "Candidate not found" });
  }

  res.status(200).json({ success: true, data: candidate[0] });
});

//==>  Update candidate
const updateCandidate = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const result = await FeaturingCandidatesService.updateCandidate(id, req.body);

  if (result && result.affectedRows > 0) {
    return res.status(200).json({ success: true, message: "Candidate updated successfully" });
  }

  res.status(400).json({ success: false, message: "Failed to update candidate" });
});

//==>  Delete candidate
const deleteCandidate = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const result = await FeaturingCandidatesService.deleteCandidate(id);

  if (result && result.affectedRows > 0) {
    return res.status(200).json({ success: true, message: "Candidate deleted successfully" });
  }

  res.status(400).json({ success: false, message: "Failed to delete candidate" });
});

module.exports = {
  addCandidate,
  getAllCandidates,
  getCandidateById,
  updateCandidate,
  deleteCandidate,
};
