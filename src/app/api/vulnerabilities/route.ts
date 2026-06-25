import { NextRequest, NextResponse } from "next/server";
import { Octokit } from "@octokit/rest";
import {
  DependabotAlert,
  FetchAlertsResponse,
  VulnerabilitySummary,
  EcosystemCount,
} from "@/types";

export async function POST(req: NextRequest) {
  try {
    const { owner, repo, token } = await req.json();

    if (!owner || !repo || !token) {
      return NextResponse.json(
        { error: "owner, repo, and token are required" },
        { status: 400 }
      );
    }

    const octokit = new Octokit({ auth: token });

    const alerts: DependabotAlert[] = [];
    let page = 1;

    while (true) {
      const { data } = await octokit.request(
        "GET /repos/{owner}/{repo}/dependabot/alerts",
        {
          owner,
          repo,
          per_page: 100,
          page,
          state: "open,dismissed,fixed",
        }
      );

      if (!data || data.length === 0) break;
      alerts.push(...(data as unknown as DependabotAlert[]));
      if (data.length < 100) break;
      page++;
    }

    const summary: VulnerabilitySummary = {
      total: alerts.length,
      open: alerts.filter((a) => a.state === "open").length,
      dismissed: alerts.filter(
        (a) => a.state === "dismissed" || a.state === "auto_dismissed"
      ).length,
      fixed: alerts.filter((a) => a.state === "fixed").length,
      critical: alerts.filter(
        (a) =>
          a.security_advisory.severity === "critical" && a.state === "open"
      ).length,
      high: alerts.filter(
        (a) => a.security_advisory.severity === "high" && a.state === "open"
      ).length,
      medium: alerts.filter(
        (a) => a.security_advisory.severity === "medium" && a.state === "open"
      ).length,
      low: alerts.filter(
        (a) => a.security_advisory.severity === "low" && a.state === "open"
      ).length,
    };

    const ecosystemMap: Record<string, number> = {};
    alerts
      .filter((a) => a.state === "open")
      .forEach((a) => {
        const eco = a.dependency.package.ecosystem;
        ecosystemMap[eco] = (ecosystemMap[eco] || 0) + 1;
      });

    const ecosystems: EcosystemCount[] = Object.entries(ecosystemMap)
      .map(([ecosystem, count]) => ({ ecosystem, count }))
      .sort((a, b) => b.count - a.count);

    const response: FetchAlertsResponse = {
      alerts: alerts.sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      ),
      summary,
      ecosystems,
      repo: `${owner}/${repo}`,
      fetchedAt: new Date().toISOString(),
    };

    return NextResponse.json(response);
  } catch (err: unknown) {
    const error = err as { status?: number; message?: string };
    if (error.status === 404) {
      return NextResponse.json(
        { error: "Repository not found or Dependabot alerts not enabled." },
        { status: 404 }
      );
    }
    if (error.status === 403) {
      return NextResponse.json(
        {
          error:
            "Access denied. Ensure your token has repo or security_events scope.",
        },
        { status: 403 }
      );
    }
    return NextResponse.json(
      { error: error.message || "Failed to fetch alerts" },
      { status: 500 }
    );
  }
}
