"use client";

import { VulnerabilitySummary } from "@/types";
import { ShieldAlert, ShieldCheck, ShieldOff, Shield } from "lucide-react";

interface Props {
  summary: VulnerabilitySummary;
}

const cards = [
  {
    key: "critical" as const,
    label: "Critical",
    bg: "bg-red-950",
    border: "border-red-700",
    text: "text-red-400",
    badge: "bg-red-700",
    icon: ShieldAlert,
  },
  {
    key: "high" as const,
    label: "High",
    bg: "bg-orange-950",
    border: "border-orange-700",
    text: "text-orange-400",
    badge: "bg-orange-700",
    icon: ShieldAlert,
  },
  {
    key: "medium" as const,
    label: "Medium",
    bg: "bg-yellow-950",
    border: "border-yellow-700",
    text: "text-yellow-400",
    badge: "bg-yellow-700",
    icon: Shield,
  },
  {
    key: "low" as const,
    label: "Low",
    bg: "bg-blue-950",
    border: "border-blue-700",
    text: "text-blue-400",
    badge: "bg-blue-700",
    icon: Shield,
  },
  {
    key: "fixed" as const,
    label: "Fixed",
    bg: "bg-green-950",
    border: "border-green-700",
    text: "text-green-400",
    badge: "bg-green-700",
    icon: ShieldCheck,
  },
  {
    key: "dismissed" as const,
    label: "Dismissed",
    bg: "bg-gray-900",
    border: "border-gray-700",
    text: "text-gray-400",
    badge: "bg-gray-700",
    icon: ShieldOff,
  },
];

export default function SeverityCards({ summary }: Props) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {cards.map(({ key, label, bg, border, text, badge, icon: Icon }) => (
        <div
          key={key}
          className={`${bg} border ${border} rounded-xl p-4 flex flex-col gap-2`}
        >
          <div className="flex items-center justify-between">
            <span className={`text-xs font-semibold uppercase tracking-wider ${text}`}>
              {label}
            </span>
            <Icon className={`w-4 h-4 ${text}`} />
          </div>
          <div className={`text-3xl font-bold ${text}`}>{summary[key]}</div>
          <div className={`text-xs ${text} opacity-70`}>
            {key === "fixed" || key === "dismissed" ? "all time" : "open"}
          </div>
        </div>
      ))}
    </div>
  );
}
