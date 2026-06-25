"use client";

import { useState } from "react";
import { Search, GitBranch, KeyRound } from "lucide-react";

interface Props {
  onFetch: (owner: string, repo: string, token: string) => void;
  loading: boolean;
}

export default function RepoConfig({ onFetch, loading }: Props) {
  const [owner, setOwner] = useState("");
  const [repo, setRepo] = useState("");
  const [token, setToken] = useState("");
  const [showToken, setShowToken] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (owner && repo && token) onFetch(owner, repo, token);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex flex-col gap-4"
    >
      <div className="flex items-center gap-2 text-gray-300 font-semibold">
        <GitBranch className="w-5 h-5" />
        Connect a GitHub Repository
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-xs text-gray-500 font-medium">Owner / Org</label>
          <input
            type="text"
            placeholder="e.g. octocat"
            value={owner}
            onChange={(e) => setOwner(e.target.value)}
            required
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-indigo-500"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs text-gray-500 font-medium">Repository</label>
          <input
            type="text"
            placeholder="e.g. hello-world"
            value={repo}
            onChange={(e) => setRepo(e.target.value)}
            required
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-indigo-500"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs text-gray-500 font-medium flex items-center gap-1">
            <KeyRound className="w-3 h-3" /> GitHub Token
          </label>
          <div className="relative">
            <input
              type={showToken ? "text" : "password"}
              placeholder="ghp_..."
              value={token}
              onChange={(e) => setToken(e.target.value)}
              required
              className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-indigo-500 w-full pr-16"
            />
            <button
              type="button"
              onClick={() => setShowToken(!showToken)}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-500 hover:text-gray-300"
            >
              {showToken ? "Hide" : "Show"}
            </button>
          </div>
          <span className="text-xs text-gray-600">
            Needs <code>repo</code> or <code>security_events</code> scope
          </span>
        </div>
      </div>
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={loading || !owner || !repo || !token}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium px-5 py-2 rounded-lg transition-colors"
        >
          <Search className="w-4 h-4" />
          {loading ? "Fetching..." : "Scan Repository"}
        </button>
      </div>
    </form>
  );
}
