import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import useAuthStore from "../store/authStore";
import PDFPreview, { invalidatePDFPreview } from "../components/PDFPreview";
import { useToast } from "./ToastProvider";

export default function Home() {
  const { notify } = useToast();
  const authUser = useAuthStore((s) => s.user);
  const loadingUser = useAuthStore((s) => s.loading);
  const setAuthUser = useAuthStore((s) => s.setUser);
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [resumeFile, setResumeFile] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [generateLoading, setGenerateLoading] = useState(false);

  const [jobProfileInput, setJobProfileInput] = useState("");

  // Sync form fields with authUser
  useEffect(() => {
    if (authUser) {
      setJobProfileInput(authUser.jobProfile || "");
    }
  }, [authUser]);

  const handleFileChange = (e) => setResumeFile(e.target.files[0]);
  const handleJobProfileChange = (e) => setJobProfileInput(e.target.value);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!jobProfileInput) return setError("Job profile is required");
    if (!resumeFile && !authUser?.resumeFile) return setError("Please upload a resume PDF");

    const formData = new FormData();
    if (resumeFile) formData.append("resume", resumeFile);
    formData.append("jobProfile", jobProfileInput);

    setLoading(true);
    try {
      const res = await API.post("/upload/resume", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setSuccess(res.data.message);
      setIsEditing(false);
      setResumeFile(null);
      setAuthUser({
        ...authUser,
        jobProfile: res.data.jobProfile,
        resumeFile: res.data.resumeFile,
      });
      // Invalidate cached preview so next mount shows updated PDF
      if (authUser?._id) invalidatePDFPreview(authUser._id);
    } catch (err) {
      const msg = err?.data?.message || err.message || "Upload failed";
      setError(msg);
      notify(msg, { type: "error" });
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateBoth = async () => {
    setError("");
    setGenerateLoading(true);
    try {
      const [notesRes, questionsRes] = await Promise.all([
        API.post("/generate/notes"),
        API.post("/generate/questions"),
      ]);

      // Pass both results to the generated page
      navigate("/generated", {
        state: {
          notes: notesRes.data.notes,
          questions: questionsRes.data.questions,
        },
      });
    } catch (err) {
      const msg = err?.data?.message || err.message || "Failed to generate content";
      setError(msg);
      notify(msg, { type: "error" });
    } finally {
      setGenerateLoading(false);
    }
  };

  if (loadingUser) return (
    <div className="p-6 max-w-xl mx-auto">
      <div className="h-6 w-1/3 bg-gray-200 rounded animate-pulse mb-4" />
      <div className="h-40 w-full bg-gray-100 rounded animate-pulse" />
    </div>
  );

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto w-full">
      <h1 className="text-2xl sm:text-3xl font-bold mb-5">Resume & Job Profile</h1>
      {error && (
        <div className="mb-3 p-3 border border-red-200 bg-red-50 text-red-700 rounded text-sm">{error}</div>
      )}
      {success && (
        <div className="mb-3 p-3 border border-green-200 bg-green-50 text-green-700 rounded text-sm">{success}</div>
      )}

      {authUser?.resumeFile && !isEditing ? (
        <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 border rounded bg-white shadow-sm md:col-span-2">
          <button
              onClick={() => setIsEditing(true)}
              className="py-3 px-4 rounded bg-yellow-500 text-white hover:bg-yellow-600 mb-3"
            >
              Edit Resume / Job Profile
            </button>
            <p><strong>Job Profile:</strong> {authUser.jobProfile || "Not set"}</p>
            <div className="mt-2">
              <strong>Resume Preview:</strong>
              <div className="mt-2">
                <PDFPreview className="h-80 md:h-[28rem]" />
              </div>
            </div>
            
          </div>
          <div className="p-6 border rounded bg-white shadow-sm flex flex-col gap-4">
            
            <button
              onClick={handleGenerateBoth}
              disabled={generateLoading}
              className={`py-3 px-4 rounded text-white ${
                generateLoading ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"
              }`}
            >
              {generateLoading ? "Generating..." : "Generate Notes & Questions"}
            </button>
            <button
              onClick={() => navigate("/chat")}
              className="py-3 px-4 rounded bg-purple-600 text-white hover:bg-purple-700"
            >
              Chat with AI
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mb-6 bg-white p-4 rounded border">
          <div>
            <label className="block mb-1 font-medium">Job Profile</label>
            <input
              type="text"
              value={jobProfileInput}
              onChange={handleJobProfileChange}
              placeholder="Enter desired job profile"
              className="w-full border p-2 rounded"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Resume (PDF)</label>
            <input type="file" accept="application/pdf" onChange={handleFileChange} />
            {authUser?.resumeFile && !resumeFile && (
              <p className="text-sm text-gray-500 mt-1">
                Current resume will remain if you don't upload a new one
              </p>
            )}
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              disabled={!jobProfileInput || loading}
              className={`w-full sm:flex-1 p-2 rounded text-white ${
                !jobProfileInput || loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-500 hover:bg-blue-600"
              }`}
            >
              {loading ? "Uploading..." : "Submit"}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsEditing(false);
                setResumeFile(null);
                setJobProfileInput(authUser?.jobProfile || "");
                setError("");
                setSuccess("");
              }}
              className="px-4 py-2 rounded border bg-white hover:bg-gray-50 w-full sm:w-auto"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Action buttons moved next to preview for desktop view; kept above for editing state only */}
    </div>
  );
}
