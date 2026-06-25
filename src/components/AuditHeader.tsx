"use client";

import { ShieldCheck, Printer } from "lucide-react";
import { FetchAlertsResponse } from "@/types";
import { format } from "date-fns";

interface Props {
  data: FetchAlertsResponse;
}

export default function AuditHeader({ data }: Props) {
  const handlePrint = () => window.print();

  const posture =
    data.summary.critical > 0
      ? { label: "Critical Risk", color: "text-red-400", dot: "bg-red-500" }
      : data.summary.high > 0
      ? { label: "High Risk", color: "text-orange-400", dot: "bg-orange-500" }
      : data.summary.medium > 0
      ? { label: "Medium Risk", color: "text-yellow-400", dot: "bg-yellow-500" }
      : data.summary.open > 0
      ? { label: "Low Risk", color: "text-blue-400", dot: "bg-blue-500" }
      : { label: "Secure", color: "text-green-400", dot: "bg-green-500" };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 print:bg-white print:border-gray-300">
      <div className="flex items-center gap-4">
        <div className="bg-indigo-950 border border-indigo-800 rounded-xl p-3">
          <ShieldCheck className="w-7 h-7 text-indigo-400" />
        </div>
        <div>
          <div className="text-xs text-gray-500 uppercase tracking-wider mb-0.5">
            Security Posture Report
          </div>
          <div className="text-xl font-bold text-gray-100 font-mono">
            {data.repo}
          </div>
          <div className="text-xs text-gray-500 mt-0.5">
            Report generated:{" "}
            {format(new Date(data.fetchedAt), "PPpp")}
          </div>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span className={`w-2.5 h-2.5 rounded-full ${posture.dot} animate-pulse`} />
          <span className={`text-sm font-semibold ${posture.color}`}>
            {posture.label}
          </span>
        </div>
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm font-medium px-4 py-2 rounded-lg transition-colors print:hidden"
        >
          <Printer className="w-4 h-4" />
          Export PDF
        </button>
      </div>
    </div>
  );
}
