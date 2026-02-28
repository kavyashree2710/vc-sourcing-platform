"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function SavedPage() {
  const [saved, setSaved] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("saved") || "[]");
    setSaved(data);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">

      {/* HEADER */}
      <div className="bg-white border-b px-8 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Saved Companies</h1>

        <div className="flex gap-4">
          <button
            onClick={() => router.back()}
            className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-300"
          >
            ← Back
          </button>

          <button
            onClick={() => router.push("/")}
            className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
          >
            Home
          </button>
        </div>
      </div>

      {/* CENTERED CONTENT */}
      <div className="p-10 flex justify-center">
        <div className="w-full max-w-3xl">

          {saved.length === 0 ? (
            <p className="text-gray-500 text-lg">No saved companies yet.</p>
          ) : (
            <ul className="bg-white border rounded-lg divide-y">

              {saved.map((c, index) => (
                <li
                  key={index}
                  className="p-4 hover:bg-gray-50 flex justify-between"
                >
                  <div>
                    <p className="font-semibold text-lg">{c.name}</p>
                    <p className="text-gray-500">{c.industry}</p>
                  </div>

                  <a
                    href={c.website}
                    target="_blank"
                    className="text-blue-500 underline"
                  >
                    Visit
                  </a>
                </li>
              ))}

            </ul>
          )}

        </div>
      </div>
    </div>
  );
}