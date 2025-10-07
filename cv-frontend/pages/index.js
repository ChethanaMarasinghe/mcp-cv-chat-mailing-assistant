import { useState } from "react";
import axios from "axios";

export default function Home() {
  const [question, setQuestion] = useState("");
  const [cvResponse, setCvResponse] = useState("");
  const [emailData, setEmailData] = useState({
    recipient: "",
    subject: "",
    body: "",
  });
  const [emailResponse, setEmailResponse] = useState("");
  const [loadingCV, setLoadingCV] = useState(false);
  const [loadingEmail, setLoadingEmail] = useState(false);

  const API_BASE = "http://localhost:8001";

  const askCV = async () => {
    if (!question.trim()) return setCvResponse("⚠️ Please enter a question.");
    setLoadingCV(true);
    setCvResponse("");
    try {
      const res = await axios.post(`${API_BASE}/query_resume`, { question });
      setCvResponse(res.data.answer);
    } catch (err) {
      console.error(err);
      setCvResponse("❌ Error: " + (err.response?.data?.error || err.message));
    } finally {
      setLoadingCV(false);
    }
  };

  const sendEmail = async () => {
    if (!emailData.recipient || !emailData.subject || !emailData.body) {
      return setEmailResponse("⚠️ Please fill all email fields.");
    }
    setLoadingEmail(true);
    setEmailResponse("");
    try {
      const res = await axios.post(`${API_BASE}/send_email`, emailData);
      setEmailResponse(res.data.status || "✅ Email sent!");
    } catch (err) {
      console.error(err);
      setEmailResponse("❌ Error: " + (err.response?.data?.error || err.message));
    } finally {
      setLoadingEmail(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 dark:from-gray-900 dark:to-gray-800 text-gray-900 dark:text-gray-100 p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <header className="text-center">
          <h1 className="text-4xl font-bold mb-2">📄 MCP CV Chat & Email</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Ask questions about your CV or send professional emails instantly.
          </p>
        </header>

        {/* CV Chat Section */}
        <section className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6 space-y-4">
          <h2 className="text-2xl font-semibold">💬 Ask about your CV</h2>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="e.g., What is my present job?"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-gray-50 dark:bg-gray-700"
            />
            <button
              onClick={askCV}
              disabled={loadingCV}
              className="px-6 py-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 disabled:opacity-50 transition"
            >
              {loadingCV ? "Loading..." : "Ask"}
            </button>
          </div>
          {cvResponse && (
            <div className="mt-3 p-4 bg-gray-100 dark:bg-gray-700 rounded-lg whitespace-pre-wrap">
              {cvResponse}
            </div>
          )}
        </section>

        {/* Email Section */}
        <section className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6 space-y-4">
          <h2 className="text-2xl font-semibold">📧 Send Email</h2>
          <div className="grid gap-3">
            <input
              type="text"
              placeholder="Recipient"
              value={emailData.recipient}
              onChange={(e) =>
                setEmailData({ ...emailData, recipient: e.target.value })
              }
              className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-gray-50 dark:bg-gray-700"
            />
            <input
              type="text"
              placeholder="Subject"
              value={emailData.subject}
              onChange={(e) =>
                setEmailData({ ...emailData, subject: e.target.value })
              }
              className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-gray-50 dark:bg-gray-700"
            />
            <textarea
              placeholder="Body"
              value={emailData.body}
              onChange={(e) =>
                setEmailData({ ...emailData, body: e.target.value })
              }
              rows={4}
              className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-gray-50 dark:bg-gray-700"
            />
          </div>
          <button
            onClick={sendEmail}
            disabled={loadingEmail}
            className="px-6 py-2 rounded-lg bg-green-600 text-white font-medium hover:bg-green-700 disabled:opacity-50 transition"
          >
            {loadingEmail ? "Sending..." : "Send"}
          </button>
          {emailResponse && (
            <div className="mt-3 p-4 bg-gray-100 dark:bg-gray-700 rounded-lg whitespace-pre-wrap">
              {emailResponse}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
