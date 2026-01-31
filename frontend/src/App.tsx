import { useEffect, useState } from "react";
import "./App.css";
import { io } from "socket.io-client";

const socket = io("http://localhost:8080");

function App() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<string[]>([]);

  useEffect(() => {
    socket.on("message", (msg) => {
      console.log("FROM SERVER:", msg);

      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socket.off("message");
    };
  }, []);

  const handleSend = () => {
    socket.send(input);
    setInput("");
  };

  return (
    <div className="w-1/2 h-2/4 mx-auto">
      <h1 className="">WebSocket Client</h1>
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="border h-9"
        />
        <button className="h-9  text-white rounded-md" onClick={handleSend}>
          send
        </button>
      </div>
      <div className="border p-4 mt-4 overflow-y-auto">
        {messages.map((m, i) => (
          <p className="border-b mt-2" key={i}>
            {m}
          </p>
        ))}
      </div>
    </div>
  );
}

export default App;
