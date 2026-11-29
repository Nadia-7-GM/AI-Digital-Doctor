"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FaArrowLeft,
  FaHeartbeat,
  FaRobot,
  FaPaperPlane,
  FaUser,
} from "react-icons/fa";

interface Message {
  id: number;
  sender: "user" | "ai";
  text: string;
}

export default function ChatPage() {
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: "ai",
      text: "Hello! I'm your AI Digital Doctor assistant. How can I help you today?",
    },
  ]);

  const sendMessage = () => {
    const trimmedMessage = message.trim();

    if (!trimmedMessage) return;

    const userMessage: Message = {
      id: Date.now(),
      sender: "user",
      text: trimmedMessage,
    };

    setMessages((previous) => [
      ...previous,
      userMessage,
    ]);

    setMessage("");

    /*
      Backend chat API will be connected here.

      Later:

      const response = await api.post("/chat/...", {
        message: trimmedMessage,
      });

      setMessages((previous) => [
        ...previous,
        {
          id: Date.now() + 1,
          sender: "ai",
          text: response.data.message,
        },
      ]);
    */

    setTimeout(() => {
      setMessages((previous) => [
        ...previous,
        {
          id: Date.now() + 1,
          sender: "ai",
          text: "Your message has been received. The AI chat backend will be connected to this interface next.",
        },
      ]);
    }, 500);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50">
      {/* Navbar */}
      <nav className="border-b border-gray-200 bg-white/90 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow">
              <FaHeartbeat size={22} />
            </div>

            <div>
              <h1 className="text-xl font-bold text-gray-900">
                AI Digital Doctor
              </h1>

              <p className="text-xs text-gray-500">
                AI Health Assistant
              </p>
            </div>
          </div>

          <Link
            href="/patient"
            className="flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-600 transition hover:bg-blue-50 hover:text-blue-600"
          >
            <FaArrowLeft />
            Dashboard
          </Link>
        </div>
      </nav>

      <div className="mx-auto max-w-5xl px-6 py-8">
        <div className="mb-6">
          <p className="text-sm font-semibold text-blue-600">
            AI ASSISTANT
          </p>

          <h2 className="mt-2 text-3xl font-bold text-gray-900">
            AI Digital Doctor
          </h2>

          <p className="mt-2 text-gray-500">
            Ask questions about your health and medical reports.
          </p>
        </div>

        {/* Chat container */}
        <div className="overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-gray-100">
          {/* Chat header */}
          <div className="flex items-center gap-4 border-b border-gray-100 bg-blue-600 p-5 text-white">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20">
              <FaRobot size={24} />
            </div>

            <div>
              <h3 className="font-bold">
                AI Health Assistant
              </h3>

              <p className="text-sm text-blue-100">
                Online • Ready to assist
              </p>
            </div>
          </div>

          {/* Messages */}
          <div className="min-h-[450px] max-h-[550px] space-y-5 overflow-y-auto bg-slate-50 p-6">
            {messages.map((item) => (
              <div
                key={item.id}
                className={`flex ${
                  item.sender === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`flex max-w-[80%] items-end gap-3 ${
                    item.sender === "user"
                      ? "flex-row-reverse"
                      : ""
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                      item.sender === "user"
                        ? "bg-blue-600 text-white"
                        : "bg-blue-100 text-blue-600"
                    }`}
                  >
                    {item.sender === "user" ? (
                      <FaUser size={14} />
                    ) : (
                      <FaRobot size={16} />
                    )}
                  </div>

                  <div
                    className={`rounded-2xl px-4 py-3 text-sm leading-6 ${
                      item.sender === "user"
                        ? "rounded-br-none bg-blue-600 text-white"
                        : "rounded-bl-none bg-white text-gray-700 shadow-sm"
                    }`}
                  >
                    {item.text}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="border-t border-gray-100 bg-white p-4">
            <div className="flex gap-3">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    sendMessage();
                  }
                }}
                placeholder="Type your health question..."
                className="flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />

              <button
                onClick={sendMessage}
                disabled={!message.trim()}
                className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300"
              >
                <FaPaperPlane />
                Send
              </button>
            </div>

            <p className="mt-3 text-center text-xs text-gray-400">
              AI responses are for informational purposes and do not
              replace professional medical advice.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}