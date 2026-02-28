"use client";

import { companies } from "../../../data/companies";
import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

export default function CompanyProfile() {
  const params = useParams();
  const router = useRouter();
  const id = Number(params.id);

  const company = companies.find((c) => c.id === id);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!company) return <div className="p-6">Company not found</div>;

  const enrich = async () => {
    setLoading(true);

    const res = await fetch("/api/enrich", {
      method: "POST",
      body: JSON.stringify({ url: company.website }),
    });

    const data = await res.json();
    setResult(data);
    setLoading(false);
  };

  const saveCompany = () => {
    const saved = JSON.parse(localStorage.getItem("saved") || "[]");

    const alreadySaved = saved.find((c) => c.id === company.id);

    if (alreadySaved) {
      alert("Company already saved!");
      return;
    }

    localStorage.setItem("saved", JSON.stringify([...saved, company]));
    alert("Company saved successfully!");
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* NAVBAR — SAME AS COMPANIES PAGE */}
      <header className="bg-white border-b px-8 py-4 flex justify-between items-center">
        <h1
          className="text-2xl font-bold text-gray-800 cursor-pointer"
          onClick={() => router.push("/companies")}
        >
          VC Sourcing Platform
        </h1>

        <div className="flex gap-6">
          <Link href="/companies" className="text-gray-600 hover:text-black">
            Companies
          </Link>

          <Link href="/saved" className="text-gray-600 hover:text-black">
            Saved
          </Link>
        </div>
      </header>

      {/* PAGE TITLE */}
      <div className="px-12 py-10">
        <h2 className="text-4xl font-bold mb-3 text-gray-900">
          Company Profile
        </h2>
        <p className="text-gray-600 text-lg">
          View company details and generate enrichment insights.
        </p>
      </div>

      {/* BIGGER CENTER CARD */}
      <div className="px-12 flex justify-center pb-16">
        <div className="w-full max-w-3xl bg-white border rounded-xl p-10 shadow-sm">

          {/* COMPANY INFO */}
          <h3 className="text-3xl font-bold text-gray-900 mb-3">
            {company.name}
          </h3>

          <p className="text-gray-500 mb-2">
            Industry: {company.industry}
          </p>

          <a
            href={company.website}
            target="_blank"
            className="text-blue-500 underline"
          >
            {company.website}
          </a>

          {/* ACTION BUTTONS */}
          <div className="mt-8 flex gap-4">
            <button
              onClick={enrich}
              className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition"
            >
              {loading ? "Enriching..." : "Enrich Company"}
            </button>

            <button
              onClick={saveCompany}
              className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition"
            >
              Save Company
            </button>
          </div>

          {/* RESULT SECTION */}
          {result && (
            <div className="mt-10 border rounded-lg p-6 bg-gray-50">
              <h4 className="font-bold text-xl mb-3">
                Enrichment Result
              </h4>

              <p className="mb-3 text-gray-700">
                {result.summary}
              </p>

              <p className="text-sm text-gray-500">
                Source: {result.source}
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}