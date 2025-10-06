import { useLocation, useNavigate } from "react-router-dom";

export default function Generated() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const notes = state?.notes || "No notes generated";
  const questions = state?.questions || "No questions generated";

  function renderSimpleMarkdown(text) {
    if (!text) return null;
    // Basic sanitization and formatting: bold (**text**) and line breaks
    const escaped = text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    const withBold = escaped.replace(/\*\*(.*?)\*\*/g, '<strong>$1<\/strong>');
    const withNewlines = withBold.replace(/\n/g, '<br/>');
    return { __html: withNewlines };
  }

  return (
    <div className="p-4 sm:p-6 max-w-6xl w-full mx-auto">
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900">Generated Results</h1>
            <p className="text-gray-600 text-sm sm:text-base mt-1">Review your preparation notes and sample questions below.</p>
          </div>
          <button
            onClick={() => navigate("/chat")}
            className="px-4 py-2 rounded bg-purple-600 text-white hover:bg-purple-700 w-full sm:w-auto"
          >
            Chat with AI
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Notes Card */}
        <section className="rounded-xl border bg-white shadow-sm">
          <div className="px-5 py-4 border-b flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-green-100 text-green-700">📝</span>
              <h2 className="text-lg font-semibold text-gray-900">Preparation Notes</h2>
            </div>
          </div>
          <div className="p-5">
            <div className="rounded-lg bg-gray-50 border p-5 max-h-[28rem] overflow-auto no-scrollbar">
              <div className="prose prose-gray max-w-none" dangerouslySetInnerHTML={renderSimpleMarkdown(notes)} />
            </div>
          </div>
        </section>

        {/* Questions Card */}
        <section className="rounded-xl border bg-white shadow-sm">
          <div className="px-5 py-4 border-b flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-purple-100 text-purple-700">❓</span>
              <h2 className="text-lg font-semibold text-gray-900">Interview Questions</h2>
            </div>
          </div>
          <div className="p-5">
            <div className="rounded-lg bg-gray-50 border p-5 max-h-[28rem] overflow-auto no-scrollbar">
              <div className="prose prose-gray max-w-none" dangerouslySetInnerHTML={renderSimpleMarkdown(questions)} />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
