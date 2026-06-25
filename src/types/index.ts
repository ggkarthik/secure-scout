export type Severity = "critical" | "high" | "medium" | "low";

export interface DependabotAlert {
  number: number;
  state: "open" | "dismissed" | "fixed" | "auto_dismissed";
  dependency: {
    package: {
      ecosystem: string;
      name: string;
    };
    manifest_path: string;
  };
  security_advisory: {
    ghsa_id: string;
    cve_id: string | null;
    summary: string;
    description: string;
    severity: Severity;
    cvss_score?: number;
    published_at: string;
    updated_at: string;
    references: { url: string }[];
  };
  security_vulnerability: {
    package: {
      ecosystem: string;
      name: string;
    };
    severity: Severity;
    vulnerable_version_range: string;
    first_patched_version: {
      identifier: string;
    } | null;
  };
  auto_dismissed_at: string | null;
  dismissed_at: string | null;
  dismissed_reason: string | null;
  fixed_at: string | null;
  created_at: string;
  updated_at: string;
  url: string;
  html_url: string;
}

export interface VulnerabilitySummary {
  total: number;
  open: number;
  dismissed: number;
  fixed: number;
  critical: number;
  high: number;
  medium: number;
  low: number;
}

export interface EcosystemCount {
  ecosystem: string;
  count: number;
}

export interface FetchAlertsRequest {
  owner: string;
  repo: string;
  token: string;
}

export interface FetchAlertsResponse {
  alerts: DependabotAlert[];
  summary: VulnerabilitySummary;
  ecosystems: EcosystemCount[];
  repo: string;
  fetchedAt: string;
  error?: string;
}
