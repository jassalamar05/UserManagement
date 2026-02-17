"use client";
import { useState } from "react";
import toast from "react-hot-toast";

export default function Add() {
  const [data, setData] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  const adding = async () => {
    try {
      setLoading(true);
      setErr(null);

      const res = await fetch("/api/user", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          age: Number(age),
        }),
      });

      const result = await res.json();
      setData(result.data || "nothing added");
      toast.success("User added successfully");
      setName("");
      setAge("");
    } catch (err) {
      console.log("err", err);
      toast.error("User not added");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      {/* Glowing card */}
      <div className="w-1/2 p-8 rounded-2xl bg-gray-900 border border-cyan-500 shadow-[0_0_25px_#06b6d4]">
        <h1 className="text-2xl font-bold text-center mb-6 text-cyan-400">
          Add New User
        </h1>

        <div className="flex flex-col gap-4">
          {/* Name input */}
          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="px-4 py-2 rounded-lg bg-gray-800 border border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 shadow-[0_0_10px_#06b6d4]"
          />

          {/* Age input */}
          <input
            type="number"
            placeholder="Enter Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="px-4 py-2 rounded-lg bg-gray-800 border border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 shadow-[0_0_10px_#06b6d4]"
          />

          {/* Button */}
          <button
            onClick={adding}
            disabled={loading}
            className="mt-2 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black font-semibold transition shadow-[0_0_20px_#06b6d4]"
          >
            {loading ? "Adding..." : "Add User"}
          </button>
        </div>
      </div>
    </div>
  );
}
