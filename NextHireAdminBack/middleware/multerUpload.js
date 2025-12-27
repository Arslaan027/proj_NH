const multer = require("multer");
const path = require("path");
const fs = require("fs");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const empId = req.body.empId;
    const uploadPath = path.join(__dirname, "../EmployeeDocuments", empId);

    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }

    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const empId = req.body.empId;
    const ext = path.extname(file.originalname);

    if (file.fieldname === "profilePic") {
      cb(null, `profilePic-${empId}${ext}`);
    } else {
      cb(null, file.originalname);
    }
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|pdf|doc|docx/;
  const extname = allowedTypes.test(
    path.extname(file.originalname).toLowerCase()
  );
  const mimetype = allowedTypes.test(file.mimetype);

  if (extname && mimetype) return cb(null, true);
  cb(new Error("Only .pdf, .doc, .docx, .jpg, .jpeg, .png files are allowed!"));
};

const upload = multer({ storage, fileFilter });

module.exports = upload;
