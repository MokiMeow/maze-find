import React, { useState, useRef, useEffect } from "react";
import OpenAI from "openai";
import { config } from "../config";

const openai = new OpenAI({
  apiKey: config.openAiApiKey,
  dangerouslyAllowBrowser: true,
});

const Chatbot: React.FC = () => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{ text: string, isUser: boolean }[]>([]);
  const lastMessageRef = useRef<HTMLDivElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() === "") return;

    setMessages([...messages, { text: input, isUser: true }]);
    setInput("");

    try {
      const res = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: input }],
      });
      setMessages((prev) => [
        ...prev,
        { text: res.choices[0].message?.content || "No response", isUser: false },
      ]);
    } catch (error) {
      console.error("Error fetching OpenAI response:", error);
    }
  };

  useEffect(() => {
    if (lastMessageRef.current) {
      lastMessageRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  return (
    <div className="fixed bottom-20 right-4 bg-white p-4 shadow-lg rounded-lg w-96 max-h-96 overflow-y-auto">
      <h2 className="text-lg font-bold mb-2">Chatbot</h2>
      <div className="mb-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`p-2 my-1 rounded ${
              message.isUser ? "bg-blue-100 text-right" : "bg-gray-100 text-left"
            }`}
          >
            {message.text}
          </div>
        ))}
        <div ref={lastMessageRef}></div>
      </div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <input
          type="text"
          value={input}
          onChange={handleInputChange}
          placeholder="Ask me anything..."
          className="border p-2 rounded"
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          Send
        </button>
      </form>
    </div>
  );
};

export default Chatbot;
