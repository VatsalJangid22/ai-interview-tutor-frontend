import { useState } from "react";
import API from "../services/api";
import useAuthStore from "../store/authStore";
import { useToast } from "./ToastProvider";

export default function Chat() {
  const { notify } = useToast();
  const authUser = useAuthStore((s) => s.user);
  const [messages, setMessages] = useState([]); // { role: 'user' | 'ai', content: string }[]
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function renderSimpleMarkdown(text) {
    if (!text) return { __html: "" };
    const escaped = text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    const withBold = escaped.replace(/\*\*(.*?)\*\*/g, '<strong>$1<\/strong>');
    const withBreaks = withBold.replace(/\n/g, '<br/>');
    return { __html: withBreaks };
  }

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setError("");

    const userMessage = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await API.post("/chat", { message: userMessage.content });
      const aiMessage = { role: "ai", content: res.data.answer };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (err) {
      console.error(err);
      const msg = err?.data?.message || err.message || "Error while chatting with AI";
      setError(msg);
      notify(msg, { type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[80vh] max-w-4xl w-full mx-auto p-4 border rounded-lg shadow bg-white">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl sm:text-2xl font-bold">Chat with AI</h1>
        <div className="text-sm text-gray-600">
          {authUser?.jobProfile ? (
            <>Job Profile: <strong>{authUser.jobProfile}</strong></>
          ) : (
            "No job profile set"
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto border rounded p-3 sm:p-4 bg-gray-50 space-y-4 no-scrollbar">
        {messages.length === 0 ? (
          <p className="text-gray-500 text-center">Start chatting with your AI Interview Tutor 👋</p>
        ) : (
          messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`px-4 py-3 rounded-2xl shadow-sm max-w-[85%] sm:max-w-[75%] text-sm sm:text-base leading-6 ${
                  msg.role === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-white border text-gray-900"
                }`}
              >
                <div dangerouslySetInnerHTML={renderSimpleMarkdown(msg.content)} />
              </div>
            </div>
          ))
        )}
        {loading && (
          <div className="flex justify-start">
            <div className="px-4 py-3 rounded-2xl bg-white border text-gray-700 animate-pulse shadow-sm">
              AI is thinking...
            </div>
          </div>
        )}
      </div>

      {error && (
        <div className="mt-2 p-3 border border-red-200 bg-red-50 text-red-700 rounded">
          {error}
        </div>
      )}

      <form onSubmit={handleSend} className="mt-4 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask something about your resume..."
          className="flex-1 border p-2 rounded"
        />
        <button
          type="submit"
          disabled={!input.trim() || loading}
          className={`px-4 py-2 rounded text-white ${
            loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          Send
        </button>
      </form>
    </div>
  );
}
