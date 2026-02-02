"use client";
import { useEffect, useState } from "react";
import { socket } from "../lib/socket";
import { Message, sendMessagePayload, User } from "../types";
import { useRouter } from "next/navigation";

function page() {
  const [inputMessage, setInputMessage] = useState("");
  const [user, setUser] = useState<User | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const fetchPreviousChat = async () => {
    setLoading(true);
    const res = await fetch("http://localhost:8080/chat");
    const data = await res.json();
    console.log(data.data);

    setMessages((prev) => [...data.data, ...prev]);
    setLoading(false);
  };

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    setUser(user);

    if (!user) {
      router.push("/");
      return;
    }

    socket.connect();
    fetchPreviousChat();

    socket.on("message", (msg: Message) => {
      setMessages((prev) => [...prev, msg]);
    });

    console.log(messages);

    return () => {
      socket.off("message");
      socket.disconnect();
    };
  }, []);

  const onSend = () => {
    if (!user) return;
    if (!inputMessage.trim()) return;
    socket.emit("message", {
      content: inputMessage,
      senderId: user?.id!,
    } satisfies sendMessagePayload);
    setInputMessage("");
  };

  return (
    <div className="border w-1/2 px-5 py-3 rounded mt-5 h-[70vh] relative bg-neutral-900 text-white">
      <h1 className="font-bold text-center text-2xl border-b border-neutral-700 pb-2">
        Chat Room, Hi {user?.username}!
      </h1>

      {loading ? (
        <p className="text-center mt-5">loading...</p>
      ) : (
        <div className="overflow-y-auto h-[85%] mt-4 space-y-3 pr-2">
          {messages.map((msg, index) => {
            const isMe = msg.senderId === user?.id;

            return (
              <div
                key={index}
                className={`flex ${isMe ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[70%] px-2  rounded-lg text-sm wrap-break-words
                ${
                  isMe
                    ? "bg-violet-700 text-white rounded-br-none"
                    : "bg-neutral-700 text-white rounded-bl-none"
                }`}
                >
                  {!isMe && (
                    <p className="text-xs text-blue-300 mt-1 ">
                      {user?.username}
                    </p>
                  )}
                 <p className="text-xl">
                  
                   {msg.content}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Input */}
      <div className="flex gap-2 absolute bottom-4 left-0 right-0 px-5">
        <input
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          type="text"
          placeholder="Type your message..."
          className="flex-1 px-3 py-2 rounded bg-neutral-800 border border-neutral-700 focus:outline-none focus:ring-2 focus:ring-violet-600"
        />
        <button
          onClick={onSend}
          disabled={!inputMessage.trim()}
          className="px-4 py-2 rounded bg-violet-700 hover:bg-violet-800 disabled:opacity-50"
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default page;
