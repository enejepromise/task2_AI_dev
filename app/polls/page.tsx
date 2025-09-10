"use client";
import { Card } from "../../components/ui/card";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import Link from "next/link";

function Modal({ open, onClose, children }: { open: boolean; onClose: () => void; children: React.ReactNode }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-8 min-w-[300px] relative">
        <button className="absolute top-2 right-2 text-lg" onClick={onClose}>&times;</button>
        {children}
      </div>
    </div>
  );
}

export default function PollsDashboard() {
  const { user, signOut } = useAuth();
  const [modalOpen, setModalOpen] = useState(false);
  const [pollQuestion, setPollQuestion] = useState("");
  const [option1, setOption1] = useState("");
  const [option2, setOption2] = useState("");
  const [polls, setPolls] = useState<{ question: string; options: string[] }[]>([]);

  function handleCreatePoll(e: React.FormEvent) {
    e.preventDefault();
    if (!pollQuestion.trim() || !option1.trim() || !option2.trim()) return;
    setPolls([...polls, { question: pollQuestion, options: [option1, option2] }]);
    setPollQuestion("");
    setOption1("");
    setOption2("");
    setModalOpen(false);
  }

  if (!user) {
    return (
      <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 p-8 gap-8">
        <h1 className="text-4xl font-extrabold mb-6 text-purple-700 drop-shadow">Welcome to the Polling App</h1>
        <p className="text-lg text-gray-600">Please log in to view the dashboard.</p>
        <Link href="/auth" className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-2 rounded-lg font-semibold shadow hover:scale-105 transition">
          Login
        </Link>
      </main>
    );
  }

  return (
    <main className="flex flex-col items-center min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 p-8 gap-8">
      <div className="w-full flex justify-between items-center">
        <h1 className="text-4xl font-extrabold text-purple-700 drop-shadow">Polls Dashboard</h1>
        <div className="flex items-center gap-4">
          <span className="text-gray-600">Welcome, {user.email}</span>
          <button onClick={signOut} className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold shadow hover:bg-red-600 transition">
            Sign Out
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
        {/* Create Poll */}
        <Card className="p-8 flex flex-col items-center justify-center shadow-lg border-2 border-purple-300 bg-white">
          <h2 className="text-2xl font-bold mb-2 text-blue-700">Create a Poll</h2>
          <p className="mb-4 text-center text-gray-600">Start a new poll and gather opinions from others.</p>
          <button onClick={() => setModalOpen(true)} className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-2 rounded-lg font-semibold shadow hover:scale-105 transition">Create Poll</button>
        </Card>
        {/* View Polls */}
        <Card className="p-8 flex flex-col items-center justify-center shadow-lg border-2 border-blue-300 bg-white">
          <h2 className="text-2xl font-bold mb-2 text-purple-700">Polls</h2>
          <p className="mb-4 text-center text-gray-600">Browse and vote on existing polls below.</p>
          <div className="w-full">
            {polls.length === 0 ? (
              <span className="text-muted-foreground">No polls yet.</span>
            ) : (
              <ul className="space-y-4">
                {polls.map((poll, idx) => (
                  <li key={idx} className="border rounded p-4 bg-gray-50">
                    <div className="font-semibold mb-2">{poll.question}</div>
                    <div className="flex gap-2">
                      {poll.options.map((opt, i) => (
                        <button key={i} className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">{opt}</button>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Card>
        {/* Recent Activities */}
        <Card className="p-8 flex flex-col items-center justify-center shadow-lg border-2 border-gray-300 bg-white">
          <h2 className="text-2xl font-bold mb-2 text-blue-700">Recent Activities</h2>
          <p className="mb-4 text-center text-gray-600">See what you and others have done recently.</p>
          <span className="text-muted-foreground">No recent activities yet.</span>
        </Card>
      </div>
      <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
        <h2 className="text-2xl font-bold mb-4 text-purple-700">Create a New Poll</h2>
        <form className="flex flex-col gap-4" onSubmit={handleCreatePoll}>
          <input
            type="text"
            placeholder="Poll question"
            className="border rounded px-3 py-2"
            value={pollQuestion}
            onChange={e => setPollQuestion(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Option 1"
            className="border rounded px-3 py-2"
            value={option1}
            onChange={e => setOption1(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Option 2"
            className="border rounded px-3 py-2"
            value={option2}
            onChange={e => setOption2(e.target.value)}
            required
          />
          <button type="submit" className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-6 py-2 rounded-lg font-semibold shadow hover:scale-105 transition">Submit</button>
        </form>
      </Modal>
    </main>
  );
}
