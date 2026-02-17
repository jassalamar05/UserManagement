"use client";
import { useEffect, useState } from "react";

export default function GetUser() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  useEffect(() => {
    const get = async () => {
      try {
        setLoading(true);
        setErr(null);

        const res = await fetch("/api/user");
        const result = await res.json();

        setData(result.data);
      } catch (err) {
        console.log("err", err);
        setErr("Failed to load users");
      } finally {
        setLoading(false);
      }
    };
    get();
  }, []);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-cyan-400">
        Loading users...
      </div>
    );

  if (err)
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-red-500">
        {err}
      </div>
    );

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="max-w-md w-full p-8 rounded-2xl bg-gray-900 border border-cyan-500 shadow-[0_0_25px_#06b6d4]">
        <h1 className="text-2xl font-bold text-center mb-6 text-cyan-400">
          Users List
        </h1>

        <div className="space-y-4">
          {data.map((item, index) => (
            <div
              key={index}
              className="p-4 rounded-lg bg-gray-800 border border-cyan-400 shadow-[0_0_12px_#06b6d4]"
            >
              <p className="text-lg font-semibold text-cyan-300">
                {item.name}
              </p>
              <p className="text-sm text-gray-300">
                Age: {item.age}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

