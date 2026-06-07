import type { MetricCard, ChartDataPoint, MultiSeriesDataPoint, ActivityEvent, NetworkNode, FaucetRequest, FaucetStatus, ResourceLink, Notification, StorageTrend, PerformanceMetric } from "@/types";

export const mockMetricCards: MetricCard[] = [
  { id: "total-storage", label: "Total Storage Used", value: "2.84", unit: "PB", change: 12.4, changeLabel: "vs last month", icon: "Database", trend: "up" },
  { id: "total-uploads", label: "Total Uploads", value: "1,247,832", change: 8.7, changeLabel: "vs last month", icon: "Upload", trend: "up" },
  { id: "active-builders", label: "Active Builders", value: "3,429", change: 23.1, changeLabel: "vs last month", icon: "Code2", trend: "up" },
  { id: "ecosystem-growth", label: "Ecosystem Growth", value: "47.3", unit: "%", change: 5.2, changeLabel: "MoM growth rate", icon: "TrendingUp", trend: "up" },
];

export const mockStorageData: ChartDataPoint[] = [
  { date: "Jan", value: 420 }, { date: "Feb", value: 580 }, { date: "Mar", value: 750 },
  { date: "Apr", value: 920 }, { date: "May", value: 1100 }, { date: "Jun", value: 1380 },
  { date: "Jul", value: 1620 }, { date: "Aug", value: 1890 }, { date: "Sep", value: 2120 },
  { date: "Oct", value: 2450 }, { date: "Nov", value: 2680 }, { date: "Dec", value: 2840 },
];

export const mockUploadActivity: MultiSeriesDataPoint[] = [
  { date: "Jan 27", uploads: 4200, downloads: 6100, storage: 12 },
  { date: "Jan 28", uploads: 5800, downloads: 7200, storage: 18 },
  { date: "Jan 29", uploads: 3900, downloads: 5400, storage: 14 },
  { date: "Jan 30", uploads: 7100, downloads: 8900, storage: 22 },
  { date: "Jan 31", uploads: 8400, downloads: 9800, storage: 31 },
  { date: "Feb 01", uploads: 6200, downloads: 7600, storage: 19 },
  { date: "Feb 02", uploads: 9100, downloads: 11200, storage: 38 },
  { date: "Feb 03", uploads: 10400, downloads: 12100, storage: 44 },
];

export const mockActivityFeed: ActivityEvent[] = [
  { id: "act-001", type: "upload", description: "Large dataset uploaded", address: "0x4f2a...8c91", timestamp: "2 min ago", size: "14.2 GB" },
  { id: "act-002", type: "builder_joined", description: "New builder joined testnet", address: "0x7d1e...3b47", timestamp: "5 min ago" },
  { id: "act-003", type: "faucet_request", description: "Faucet tokens requested", address: "0x2c8f...9a12", timestamp: "11 min ago", size: "10 APT" },
  { id: "act-004", type: "node_online", description: "Storage node came online", address: "Node EU-West-3", timestamp: "18 min ago" },
  { id: "act-005", type: "upload", description: "AI model weights uploaded", address: "0x9b3c...7f28", timestamp: "24 min ago", size: "4.8 GB" },
  { id: "act-006", type: "download", description: "Video stream retrieved", address: "0x1a5d...6e39", timestamp: "31 min ago", size: "2.1 GB" },
];

export const mockNetworkNodes: NetworkNode[] = [
  { id: "node-us-east-1", region: "US East", status: "online", latency: 12, storageUsed: 420, storageTotal: 500, uptime: 99.98 },
  { id: "node-eu-west-1", region: "EU West", status: "online", latency: 18, storageUsed: 380, storageTotal: 500, uptime: 99.95 },
  { id: "node-ap-south-1", region: "AP South", status: "online", latency: 24, storageUsed: 290, storageTotal: 500, uptime: 99.91 },
  { id: "node-us-west-2", region: "US West", status: "degraded", latency: 45, storageUsed: 310, storageTotal: 500, uptime: 98.12 },
  { id: "node-sa-east-1", region: "SA East", status: "online", latency: 31, storageUsed: 180, storageTotal: 300, uptime: 99.87 },
];

export const mockFaucetStatus: FaucetStatus = {
  available: true, balance: 48200, token: "APT", dailyLimit: 10, requestsToday: 342, resetTime: "06:00 UTC",
};

export const mockFaucetHistory: FaucetRequest[] = [
  { id: "f-001", address: "0x4f2a8b9c1d3e5f6a7b8c9d0e1f2a3b4c", amount: 10, token: "APT", status: "confirmed", txHash: "0xa1b2c3", timestamp: "2026-02-07T14:32:00Z", network: "testnet" },
  { id: "f-002", address: "0x7d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a", amount: 10, token: "APT", status: "confirmed", txHash: "0xb2c3d4", timestamp: "2026-02-07T14:28:00Z", network: "testnet" },
  { id: "f-003", address: "0x2c8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b", amount: 10, token: "APT", status: "pending", timestamp: "2026-02-07T14:25:00Z", network: "testnet" },
  { id: "f-004", address: "0x9b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e", amount: 10, token: "shelbyUSD", status: "failed", timestamp: "2026-02-07T14:10:00Z", network: "devnet" },
];

export const mockResources: ResourceLink[] = [
  { id: "shelby-website", title: "Shelby Website", description: "The official Shelby Protocol homepage", url: "https://shelby.xyz", category: "official", icon: "Globe", isExternal: true, badge: "Official" },
  { id: "shelby-docs", title: "Shelby Docs", description: "Full protocol documentation and SDK guides", url: "https://docs.shelby.xyz", category: "docs", icon: "BookOpen", isExternal: true, badge: "Docs" },
  { id: "shelby-twitter", title: "Shelby on X", description: "Follow Shelby for the latest updates", url: "https://x.com/shelbyprotocol", category: "social", icon: "Twitter", isExternal: true },
  { id: "shelby-github", title: "GitHub", description: "Open-source example apps built on Shelby", url: "https://github.com/shelby", category: "tools", icon: "Github", isExternal: true },
  { id: "shelby-sdk", title: "TypeScript SDK", description: "Install @shelby-protocol/sdk", url: "https://docs.shelby.xyz/sdks/typescript", category: "docs", icon: "Code2", isExternal: true },
];

export const mockNotifications: Notification[] = [
  { id: "n-001", title: "Network Update", message: "Node EU-West-3 experiencing degraded performance.", type: "warning", timestamp: "5 min ago", read: false },
  { id: "n-003", title: "SDK Update", message: "@shelby-protocol/sdk v0.4.2 released.", type: "info", timestamp: "3 hr ago", read: true },
];

export const mockStorageTrends: StorageTrend[] = [
  { date: "Week 1", used: 1200, allocated: 2000, growth: 4.2 },
  { date: "Week 2", used: 1480, allocated: 2200, growth: 5.8 },
  { date: "Week 3", used: 1720, allocated: 2400, growth: 6.1 },
  { date: "Week 4", used: 1950, allocated: 2600, growth: 7.4 },
  { date: "Week 5", used: 2180, allocated: 2800, growth: 8.9 },
  { date: "Week 6", used: 2410, allocated: 3000, growth: 9.2 },
  { date: "Week 7", used: 2640, allocated: 3200, growth: 11.1 },
  { date: "Week 8", used: 2840, allocated: 3400, growth: 12.4 },
];

export const mockPerformanceMetrics: PerformanceMetric[] = [
  { id: "write", label: "Avg Write Speed", value: 1240, unit: "MB/s", benchmark: 1000, status: "good" },
  { id: "read", label: "Avg Read Speed", value: 2180, unit: "MB/s", benchmark: 2000, status: "good" },
  { id: "latency", label: "Network Latency", value: 21, unit: "ms", benchmark: 50, status: "good" },
  { id: "uptime", label: "Global Uptime", value: 99.94, unit: "%", benchmark: 99.9, status: "good" },
  { id: "errors", label: "Error Rate", value: 0.06, unit: "%", benchmark: 0.1, status: "good" },
];
