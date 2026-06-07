export interface MetricCard {
  id: string;
  label: string;
  value: string | number;
  change: number;
  changeLabel: string;
  icon: string;
  unit?: string;
  trend: "up" | "down" | "neutral";
}

export interface ChartDataPoint {
  date: string;
  value: number;
}

export interface MultiSeriesDataPoint {
  date: string;
  uploads: number;
  downloads: number;
  storage: number;
}

export type ActivityType = "upload" | "download" | "wallet_connect" | "faucet_request" | "builder_joined" | "node_online";

export interface ActivityEvent {
  id: string;
  type: ActivityType;
  description: string;
  address?: string;
  timestamp: string;
  size?: string;
  txHash?: string;
}

export interface NetworkNode {
  id: string;
  region: string;
  status: "online" | "degraded" | "offline";
  latency: number;
  storageUsed: number;
  storageTotal: number;
  uptime: number;
}

export interface FaucetRequest {
  id: string;
  address: string;
  amount: number;
  token: "APT" | "shelbyUSD";
  status: "pending" | "confirmed" | "failed";
  txHash?: string;
  timestamp: string;
  network: "testnet" | "devnet";
}

export interface FaucetStatus {
  available: boolean;
  balance: number;
  token: string;
  dailyLimit: number;
  requestsToday: number;
  resetTime: string;
}

export interface ResourceLink {
  id: string;
  title: string;
  description: string;
  url: string;
  category: string;
  icon: string;
  isExternal: boolean;
  badge?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  timestamp: string;
  read: boolean;
}

export interface StorageTrend {
  date: string;
  used: number;
  allocated: number;
  growth: number;
}

export interface PerformanceMetric {
  id: string;
  label: string;
  value: number;
  unit: string;
  benchmark: number;
  status: "good" | "warning" | "critical";
}
