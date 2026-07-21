import React, { useEffect, useRef, useState } from "react";

const getGuideResponse = (question: string) => {
  const normalized = question.toLowerCase();

  if (normalized.includes("dijkstra")) {
    return "Dijkstra's algorithm finds a shortest path by repeatedly visiting the unvisited node with the smallest known distance. It also supports weighted graphs when edge weights are non-negative.";
  }

  if (normalized.includes("bfs") || normalized.includes("breadth")) {
    return "Breadth-first search explores the grid one level at a time. On this unweighted grid, it finds a path with the fewest steps.";
  }

  if (normalized.includes("dfs") || normalized.includes("depth")) {
    return "Depth-first search follows one route as far as possible before backtracking. It can find a path, but it does not guarantee the shortest one.";
  }

  if (normalized.includes("start") || normalized.includes("end")) {
    return "Click one cell to set the start, then another cell to set the destination. After both are placed, additional clicks toggle walls.";
  }

  if (normalized.includes("wall") || normalized.includes("obstacle")) {
    return "After choosing the start and destination, click or drag across cells to add or remove walls. Use Clear board to reset everything.";
  }

  if (normalized.includes("maze")) {
    return "Choose Random Maze for scattered obstacles or Recursive Maze for a structured maze, then select an algorithm and press the send button to visualize it.";
  }

  if (normalized.includes("speed")) {
    return "Use the Speed control to cycle between fast, medium, and slow animation speeds.";
  }

  return "I can explain Dijkstra, BFS, DFS, start and end points, walls, maze generation, or animation speed.";
};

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

    const question = input.trim();
    setMessages((previous) => [
      ...previous,
      { text: question, isUser: true },
      { text: getGuideResponse(question), isUser: false },
    ]);
    setInput("");
  };

  useEffect(() => {
    if (lastMessageRef.current) {
      lastMessageRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  return (
    <div className="fixed bottom-20 right-4 bg-white p-4 shadow-lg rounded-lg w-96 max-h-96 overflow-y-auto">
      <h2 className="text-lg font-bold mb-2">Pathfinding guide</h2>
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
          placeholder="Ask about BFS, DFS, or Dijkstra..."
          aria-label="Ask the pathfinding guide"
          className="border p-2 rounded"
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          Ask
        </button>
      </form>
    </div>
  );
};

export default Chatbot;
