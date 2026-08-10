export interface SLAPlanItem {
  id: string;
  name: string;
  badge?: string;
  isPopular?: boolean;
  responseTime: string;
  description: string;
  priceNote: string;
  features: string[];
  targetAudience: string;
  iconName: string;
}

export const slaPlansData: SLAPlanItem[] = [
  {
    id: 'standard',
    name: 'STANDARD',
    responseTime: '24-Hour Response Target',
    description: 'Essential IT maintenance coverage for non-critical environments and small office setups.',
    priceNote: 'Tailored per asset count',
    features: [
      '24-Hour Response Time Target for Non-Critical Issues',
      'Quarterly Scheduled Preventive Maintenance Visits',
      'Helpdesk Support (9 AM – 6 PM, Mon–Fri)',
      'Remote Diagnostic & Support Assistance',
      'Standard Hardware & Software Diagnostics',
      'Monthly Infrastructure Summary Report',
    ],
    targetAudience: 'Ideal for small offices, administrative suites, and non-24/7 businesses.',
    iconName: 'Clock',
  },
  {
    id: 'gold',
    name: 'GOLD',
    badge: 'MOST POPULAR',
    isPopular: true,
    responseTime: '4-Hour Response Target',
    description: 'High-priority support designed for active commercial environments and growing mid-market enterprises.',
    priceNote: 'Customized contract pricing',
    features: [
      '4-Hour Rapid Response Target for All Critical Tickets',
      'Monthly Scheduled Preventive Maintenance Visits',
      'Extended Helpdesk Support (8 AM – 8 PM, 6 Days/Week)',
      'On-Site Engineer Dispatch upon Escalation',
      'Firewall Security & Network Topology Hygiene Audits',
      'Dedicated Technical Account Lead',
      'Priority Spare Parts Allocation',
    ],
    targetAudience: 'Recommended for corporate offices, retail stores, hotels, and logistics hubs.',
    iconName: 'ShieldAlert',
  },
  {
    id: 'platinum',
    name: 'PLATINUM',
    badge: 'MISSION CRITICAL',
    responseTime: '30-Minute Emergency Response Target',
    description: 'Ultra-fast emergency dispatch for mission-critical infrastructure with zero tolerance for downtime.',
    priceNote: 'Custom SLA enterprise agreement',
    features: [
      '30-Minute Emergency Response Target for Server/Network Outages',
      '24/7/365 Dedicated Emergency IT Hotline & Operations Center',
      'Bi-Weekly Preventive Maintenance & Health Verification',
      'Guaranteed On-Site SLA Engineer Dispatch',
      'Standby Hardware & Spare Equipment Backup Pool',
      'Real-Time SLA Compliance & Executive Reporting',
      'Quarterly Disaster Recovery & Backup Simulation',
    ],
    targetAudience: 'Designed for data centers, 24/7 logistics, financial offices, and large enterprise hubs.',
    iconName: 'Zap',
  },
];
