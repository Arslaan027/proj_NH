// Generate a random Job ID
export const generateJobId = () => {
  return `JOB-${Math.floor(100000 + Math.random() * 900000)}`;
};

// Decode JWT token and return payload safely
export const decodeToken = (token) => {
  try {
    if (!token) return null;
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload;
  } catch (err) {
    console.error("Error decoding token:", err);
    return null;
  }
};

// Prefill job form based on token payload
export const getPrefilledJobForm = (token) => {
  const payload = decodeToken(token);
  if (!payload) return {};
  return {
    CompanyName: payload.company?.name || "",
    CompanyLocation: payload.company?.location || "",
    PostersName: payload.poster?.name || "",
    PostersContactEmail: payload.poster?.email || "",
    PostersContactNumber: payload.poster?.phone || "",
  };
};

// Reset job form while keeping JobId and prefilled token data
export const resetJobForm = (token) => ({
  JobId: generateJobId(),
  JobTitle: "",
  JobLocation: "",
  PayRate: "",
  JobType: "",
  Description: "",
  SkillSetNeeded: "",
  WorkMode: "",
  ...getPrefilledJobForm(token),
});

// Utility: maskCompanyName
export const maskText = (text) => {
  if (!text) return "";

  const cleanText = text.trim();
  const len = cleanText.length;

  if (len <= 2) return "*".repeat(len).padEnd(10, "*");

  // Random start visible chars (1–4)
  const visibleStartCount = Math.floor(Math.random() * Math.min(4, len / 2)) + 1;

  // Random end visible chars (1–2)
  const endVisibleCount = Math.floor(Math.random() * 2) + 1;

  const maskStart = visibleStartCount;
  const maskEnd = len - endVisibleCount;

  let masked = "";
  for (let i = 0; i < len; i++) {
    if (i >= maskStart && i < maskEnd) {
      masked += "*";
    } else {
      masked += cleanText[i];
    }
  }

  // Always return 10 characters (trim or pad)
  if (masked.length > 10) {
    masked = masked.slice(0, 10);
  } else if (masked.length < 10) {
    masked = masked.padEnd(10, "*");
  }

  return masked;
};


