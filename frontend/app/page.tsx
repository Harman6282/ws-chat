"use client";
import { useRouter } from "next/navigation";
import { useContext, useEffect, useState } from "react";

export default function Home() {
  const [name, setName] = useState("");
  const router = useRouter();

  useEffect(() => {
    let user = localStorage.getItem("user");
    user = JSON.parse(user || "null");
    if (user) {
      router.push("/chat");
    }
  }, []);

  const signup = async (name: string) => {
    try {
      const res = await fetch("http://localhost:8080/user", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name }),
      });
      const data = await res.json();
      console.log(data.data[0]);
      localStorage.setItem("user", JSON.stringify(data.data[0]));
    } catch (error) {
      console.log(error);
    }
  };

  const onSubmit = () => {
    signup(name);

    console.log(name);
    setName("");
    router.push("/chat");
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="border p-10 rounded flex flex-col gap-4 text-2xl">
        <h1>Welcom to chat app</h1>
        <input
          className="border py-1 px-1 rounded ps-3 text-lg"
          type="text"
          placeholder="username"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button className="border rounded inline px-0" onClick={onSubmit}>
          submit
        </button>
      </div>
    </div>
  );
}
