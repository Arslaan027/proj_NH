import React, { useState } from "react";
import { Upload, FileText, CheckCircle, ArrowRight } from "lucide-react";
import { toast } from "../Services/Toast";
import { addFeaturingCandidate } from "../Services/apis";

const SubmitResume = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    location: "",
    currentRole: "",
    experience: "",
    desiredRole: "",
    desiredSalary: "",
    availability: "",
    coverLetter: "",
    linkedinUrl: "",
    portfolioUrl: "",
    agreeToTerms: false,
    agreeToContact: false,
  });

  const [resumeFile, setResumeFile] = useState(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please upload a file smaller than 5MB",
          variant: "destructive",
        });
        return;
      }
      if (
        ![
          "application/pdf",
          "application/msword",
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ].includes(file.type)
      ) {
        toast({
          title: "Invalid file type",
          description: "Please upload a PDF or Word document",
          variant: "destructive",
        });
        return;
      }
      setResumeFile(file);
    }
  };

// const handleSubmit = async (e) => {
//   e.preventDefault();

//   if (!resumeFile) {
//     toast({
//       title: "Resume required",
//       description: "Please upload your resume",
//       variant: "destructive",
//     });
//     return;
//   }

//   if (!formData.agreeToTerms) {
//     toast({
//       title: "Terms required",
//       description: "Please accept the terms and conditions",
//       variant: "destructive",
//     });
//     return;
//   }

//   setIsSubmitting(true);

//   try {
//     // In production, you would upload the file and get a URL
//     // For now, simulate with a placeholder or use resumeFile.name as URL
//     const resume_url = `https://example.com/resumes/${resumeFile.name}`;

//     const payload = {
//       first_name: formData.firstName,
//       last_name: formData.lastName,
//       email: formData.email,
//       phone: formData.phone,
//       location: formData.location,
//       current_role: formData.currentRole,
//       experience: formData.experience,
//       desired_role: formData.desiredRole,
//       desired_salary: formData.desiredSalary,
//       availability: formData.availability,
//       resume_url,
//       cover_letter: formData.coverLetter,
//       linkedin_url: formData.linkedinUrl,
//       portfolio_url: formData.portfolioUrl,
//       agree_to_terms: formData.agreeToTerms,
//       agree_to_contact: formData.agreeToContact,
//     };

//     const response = await addFeaturingCandidate(payload);

//     setIsSubmitting(false);
//     setIsSubmitted(true);

//     toast({
//       title: "Resume submitted successfully!",
//       description: response.message || "We'll review your application and get back to you soon.",
//     });
//   } catch (error) {
//     setIsSubmitting(false);
//     toast({
//       title: "Submission failed",
//       description: error.message || "Something went wrong",
//       variant: "destructive",
//     });
//   }
// };

const handleSubmit = async (e) => {
  e.preventDefault();

  if (!resumeFile) {
    toast({
      title: "Resume required",
      description: "Please upload your resume",
      variant: "destructive",
    });
    return;
  }

  if (!formData.agreeToTerms) {
    toast({
      title: "Terms required",
      description: "Please accept the terms and conditions",
      variant: "destructive",
    });
    return;
  }

  setIsSubmitting(true);

  try {
    const payload = {
      first_name: formData.firstName,
      last_name: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      location: formData.location,
      current_role: formData.currentRole,
      experience: formData.experience,
      desired_role: formData.desiredRole,
      desired_salary: formData.desiredSalary,
      availability: formData.availability,
      cover_letter: formData.coverLetter,
      linkedin_url: formData.linkedinUrl,
      portfolio_url: formData.portfolioUrl,
      agree_to_terms: formData.agreeToTerms,
      agree_to_contact: formData.agreeToContact,
    };

    const response = await addFeaturingCandidate(payload, resumeFile);

    setIsSubmitting(false);
    setIsSubmitted(true);

    toast({
      title: "Resume submitted successfully!",
      description:
        response.message || "We'll review your application and get back to you soon.",
    });
  } catch (error) {
    setIsSubmitting(false);
    toast({
      title: "Submission failed",
      description: error.message || "Something went wrong",
      variant: "destructive",
    });
  }
};


  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
        <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 text-center">
          <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Application Submitted!
          </h2>
          <p className="text-gray-600 mb-6">
            Thank you for submitting your resume. Our team will review your
            application and contact you within 2-3 business days.
          </p>
          <div className="space-y-3">
            <button
              className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center justify-center"
              onClick={() => (window.location.href = "/jobs")}
            >
              Browse Jobs <ArrowRight className="ml-2 h-4 w-4" />
            </button>
            <button
              className="w-full border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-100"
              onClick={() => (window.location.href = "/")}
            >
              Return Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Submit Your Resume
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Take the first step towards your dream career. Upload your resume
            and let us connect you with amazing opportunities.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Info */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                Personal Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  "firstName",
                  "lastName",
                  "email",
                  "phone",
                  "location",
                  "linkedinUrl",
                ].map((field) => (
                  <div key={field}>
                    <label
                      htmlFor={field}
                      className="block text-sm font-medium text-gray-700"
                    >
                      {field === "linkedinUrl"
                        ? "LinkedIn Profile (Optional)"
                        : `${field
                            .replace(/([A-Z])/g, " $1")
                            .replace(/^./, (str) => str.toUpperCase())} *`}
                    </label>
                    <input
                      type={
                        field === "email"
                          ? "email"
                          : field === "phone"
                          ? "tel"
                          : "text"
                      }
                      id={field}
                      placeholder={
                        field === "location"
                          ? "City, State"
                          : field === "linkedinUrl"
                          ? "https://linkedin.com/in/yourprofile"
                          : ""
                      }
                      required={field !== "linkedinUrl"}
                      value={formData[field]}
                      onChange={(e) => handleInputChange(field, e.target.value)}
                      className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Professional Info */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                Professional Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {["currentRole", "desiredRole"].map((field) => (
                  <div key={field}>
                    <label
                      htmlFor={field}
                      className="block text-sm font-medium text-gray-700"
                    >
                      {field === "currentRole"
                        ? "Current Role *"
                        : "Desired Role *"}
                    </label>
                    <input
                      type="text"
                      id={field}
                      placeholder={
                        field === "currentRole"
                          ? "e.g., Software Engineer"
                          : "e.g., Senior Software Engineer"
                      }
                      required
                      value={formData[field]}
                      onChange={(e) => handleInputChange(field, e.target.value)}
                      className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                ))}

                <div>
                  <label
                    htmlFor="experience"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Years of Experience *
                  </label>
                  <select
                    id="experience"
                    value={formData.experience}
                    onChange={(e) =>
                      handleInputChange("experience", e.target.value)
                    }
                    className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="">Select experience level</option>
                    <option value="0-1">0-1 years</option>
                    <option value="1-3">1-3 years</option>
                    <option value="3-5">3-5 years</option>
                    <option value="5-10">5-10 years</option>
                    <option value="10+">10+ years</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="desiredSalary"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Desired Salary Range
                  </label>
                  <select
                    id="desiredSalary"
                    value={formData.desiredSalary}
                    onChange={(e) =>
                      handleInputChange("desiredSalary", e.target.value)
                    }
                    className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="">Select salary range</option>
                    <option value="40k-60k">£40k - £60k</option>
                    <option value="60k-80k">£60k - £80k</option>
                    <option value="80k-100k">£80k - £100k</option>
                    <option value="100k-120k">£100k - £120k</option>
                    <option value="120k-150k">£120k - £150k</option>
                    <option value="150k+">£150k+</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label
                    htmlFor="availability"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Availability *
                  </label>
                  <select
                    id="availability"
                    value={formData.availability}
                    onChange={(e) =>
                      handleInputChange("availability", e.target.value)
                    }
                    className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="">When can you start?</option>
                    <option value="immediately">Immediately</option>
                    <option value="2-weeks">2 weeks notice</option>
                    <option value="1-month">1 month</option>
                    <option value="2-months">2-3 months</option>
                    <option value="flexible">Flexible</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label
                    htmlFor="portfolioUrl"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Portfolio/Website URL (Optional)
                  </label>
                  <input
                    id="portfolioUrl"
                    type="url"
                    placeholder="https://yourportfolio.com"
                    value={formData.portfolioUrl}
                    onChange={(e) =>
                      handleInputChange("portfolioUrl", e.target.value)
                    }
                    className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>
            </div>

            {/* Resume Upload */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                Resume Upload
              </h2>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-green-400 transition-colors">
                <input
                  type="file"
                  id="resume"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <label htmlFor="resume" className="cursor-pointer">
                  <div className="space-y-4">
                    {resumeFile ? (
                      <>
                        <FileText className="h-12 w-12 text-green-600 mx-auto" />
                        <div>
                          <p className="text-lg font-medium text-gray-900">
                            {resumeFile.name}
                          </p>
                          <p className="text-sm text-gray-600">
                            {(resumeFile.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                        {/* <button
                          type="button"
                          className="px-4 py-2 border rounded-lg text-gray-700 hover:bg-gray-100 mt-2"
                        >
                          Change File
                        </button> */}
                      </>
                    ) : (
                      <>
                        <Upload className="h-12 w-12 text-gray-400 mx-auto" />
                        <div>
                          <p className="text-lg font-medium text-gray-900">
                            Tap anywhere to Upload your resume
                          </p>
                          <p className="text-sm text-gray-600">
                            PDF, DOC, or DOCX format (max 5MB)
                          </p>
                        </div>
                        {/* <button
                          type="button"
                          className="px-4 py-2 border rounded-lg text-gray-700 hover:bg-gray-100 mt-2"
                        >
                          Choose File
                        </button> */}
                      </>
                    )}
                  </div>
                </label>
              </div>
            </div>

            {/* Cover Letter */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                Cover Letter (Optional)
              </h2>
              <label
                htmlFor="coverLetter"
                className="block text-sm font-medium text-gray-700"
              >
                Tell us about yourself and your career goals
              </label>
              <textarea
                id="coverLetter"
                rows={6}
                placeholder="Share your career goals..."
                value={formData.coverLetter}
                onChange={(e) =>
                  handleInputChange("coverLetter", e.target.value)
                }
                className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            {/* Terms */}
            <div className="space-y-4">
              <div className="flex items-start space-x-2">
                <input
                  type="checkbox"
                  id="agreeToTerms"
                  checked={formData.agreeToTerms}
                  onChange={(e) =>
                    handleInputChange("agreeToTerms", e.target.checked)
                  }
                  className="mt-1"
                />
                <label htmlFor="agreeToTerms" className="text-sm text-gray-700">
                  I agree to the{" "}
                  <a href="#" className="text-green-600 hover:underline">
                    Terms and Conditions
                  </a>{" "}
                  and
                  <a href="#" className="text-green-600 hover:underline ml-1">
                    Privacy Policy
                  </a>
                  . *
                </label>
              </div>
              <div className="flex items-start space-x-2">
                <input
                  type="checkbox"
                  id="agreeToContact"
                  checked={formData.agreeToContact}
                  onChange={(e) =>
                    handleInputChange("agreeToContact", e.target.checked)
                  }
                  className="mt-1"
                />
                <label
                  htmlFor="agreeToContact"
                  className="text-sm text-gray-700"
                >
                  I agree to be contacted by Next Hire Recruitment regarding job
                  opportunities and career advice.
                </label>
              </div>
            </div>

            {/* Submit */}
            <div className="flex justify-center pt-6">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`px-12 py-3 rounded-lg text-white flex items-center justify-center ${
                  isSubmitting
                    ? "bg-gray-400"
                    : "bg-green-600 hover:bg-green-700"
                }`}
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>{" "}
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Resume <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SubmitResume;
