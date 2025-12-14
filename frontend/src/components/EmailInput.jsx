// src/components/EmailInput.jsx
import { useState } from "react";

export default function EmailInput({ onResult }) {
  const [email, setEmail] = useState("");

  const verifyEmail = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/email/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();
      if (typeof onResult === "function") {
        onResult(data);
      } else {
        console.error("onResult is not a function");
      }
    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      if (typeof onResult === "function") {
        onResult({ status: "Error", reason: "Server not reachable" });
      } else {
        console.error("onResult is not a function");
      }
    }
  };

  return (
    <div className="flex gap-2">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="example@example.com"
        className="border border-gray-300 p-2 flex-1 rounded"
      />
      <button
        onClick={verifyEmail}
        className="bg-black text-white px-4 py-2 rounded hover:bg-gray-700"
      >
        Validate
      </button>
    </div>
  );
}
