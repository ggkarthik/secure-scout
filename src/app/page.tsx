"use client";

import { useState } from "react";
import RepoConfig from "@/components/RepoConfig";
import SeverityCards from "@/components/SeverityCards";
import SeverityChart from "@/components/SeverityChart";
import EcosystemChart from "@/components/EcosystemChart";
import VulnerabilityTable from "@/components/VulnerabilityTable";
import AuditHeader from "@/components/AuditHeader";
import { FetchAlertsResponse } from "@/types";
import { Shield, AlertCircle } from "lucide-react";

export default function Home() {
  const [data, setData] = useState<FetchAlertsResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFetch = async (owner: string, repo: string, token: string) => {
    setLoading(true);
    setError(null);
    setData(null);
    try {
      const res = await fetch("/api/vulnerabilities", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ owner, repo, token }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Failed to fetch vulnerabilities");
      } else {
        setData(json);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-950 text-gray-100">
      {/* Nav */}
      <nav className="border-b border-gray-800 bg-gray-950 sticky top-0 z-10 print:hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center gap-3">
          <div className="bg-indigo-600 rounded-lg p-1.5">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight text-white">
            Secure<span className="text-indigo-400">Scout</span>
          </span>
          <span className="ml-2 text-xs text-gray-500 border border-gray-700 rounded px-2 py-0.5">
            Dependabot Dashboard
          </span>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 flex flex-col gap-8">
        {/* Config */}
        <div className="print:hidden">
          <RepoConfig onFetch={handleFetch} loading={loading} />
        </div>

        {/* Error */}
        {error && (
          <div className="flex items-center gap-3 bg-red-950 border border-red-800 text-red-300 rounded-xl px-5 py-4 text-sm">
            <AlertCircle className="w-5 h-5 shrink-0" />
            {error}
          </div>
        )}

        {/* Loading skeleton */}
        {loading && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 animate-pulse">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="bg-gray-900 border border-gray-800 rounded-xl h-24"
              />
            ))}
          </div>
        )}

        {/* Dashboard */}
        {data && (
          <div className="flex flex-col gap-8">
            <AuditHeader data={data} />
            <SeverityCards summary={data.summary} />

            {/* Charts row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
                <div className="text-sm font-semibold text-gray-300 mb-4">
                  Severity Distribution (Open)
                </div>
                <SeverityChart summary={data.summary} />
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
                <div className="text-sm font-semibold text-gray-300 mb-4">
                  Vulnerabilities by Ecosystem (Open)
                </div>
                <EcosystemChart ecosystems={data.ecosystems} />
              </div>
            </div>

            {/* Summary stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Total Alerts", value: data.summary.total, sub: "all time" },
                { label: "Open", value: data.summary.open, sub: "require attention" },
                { label: "Remediated", value: data.summary.fixed, sub: "fixed by upgrade" },
                { label: "Dismissed", value: data.summary.dismissed, sub: "accepted / not applicable" },
              ].map((stat) => (
                <div key={stat.label} className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                  <div className="text-2xl font-bold text-gray-100">{stat.value}</div>
                  <div className="text-sm text-gray-300 font-medium mt-0.5">{stat.label}</div>
                  <div className="text-xs text-gray-600 mt-0.5">{stat.sub}</div>
                </div>
              ))}
            </div>

            {/* Table */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
              <div className="text-sm font-semibold text-gray-300 mb-4">
                Vulnerability Details
              </div>
              <VulnerabilityTable alerts={data.alerts} />
            </div>

            {/* Audit footer */}
            <div className="border-t border-gray-800 pt-4 text-xs text-gray-600 flex flex-col md:flex-row gap-2 justify-between">
              <span>Data sourced from GitHub Dependabot API · Repository: {data.repo}</span>
              <span>Report generated {new Date(data.fetchedAt).toUTCString()}</span>
            </div>
          </div>
        )}

        {/* Empty state */}
        {!data && !loading && !error && (
          <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
              <Shield className="w-10 h-10 text-indigo-500 mx-auto" />
            </div>
            <div className="text-gray-400 text-sm max-w-xs">
              Enter a GitHub repository and personal access token above to scan for Dependabot vulnerability alerts.
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
