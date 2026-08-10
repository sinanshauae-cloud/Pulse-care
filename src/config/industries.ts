export interface IndustryItem {
  id: string;
  name: string;
  iconName: string;
  description: string;
  keyRequirements: string[];
}

export const industriesData: IndustryItem[] = [
  {
    id: 'corporate-offices',
    name: 'Corporate Offices',
    iconName: 'Building2',
    description: 'High-density workstation connectivity, Active Directory, server rack maintenance, and secure VPN topologies.',
    keyRequirements: ['Workstation fleet uptime', 'Core network VLANs', 'VoIP & Conference AV', 'Daily backup verification'],
  },
  {
    id: 'retail',
    name: 'Retail & Multi-Location Outlets',
    iconName: 'Store',
    description: 'POS terminal connectivity, barcode scanner peripherals, store Wi-Fi, and real-time CCTV security feeds.',
    keyRequirements: ['POS power redundancy', 'Store Wi-Fi coverage', 'Receipt printer AMC', 'NVR 30-day retention'],
  },
  {
    id: 'education',
    name: 'Education & Academics',
    iconName: 'GraduationCap',
    description: 'Campus-wide Wi-Fi access points, computer lab maintenance, student firewall filtering, and server infrastructure.',
    keyRequirements: ['High-density AP roaming', 'Content filtering firewall', 'Lab PC fleet management', 'UPS battery backups'],
  },
  {
    id: 'hospitality',
    name: 'Hospitality & Hotels',
    iconName: 'Hotel',
    description: '24/7 guest Wi-Fi coverage, access control door locks, PMS server maintenance, and IP camera surveillance.',
    keyRequirements: ['Zero-downtime PMS server', 'Guest Wi-Fi SLA', 'Keycard access support', '24/7 emergency dispatch'],
  },
  {
    id: 'warehouses-logistics',
    name: 'Warehouses & Logistics',
    iconName: 'Truck',
    description: 'Rugged handheld Wi-Fi connectivity, thermal shipping label printers, surveillance, and core switches.',
    keyRequirements: ['High-bay AP coverage', 'Industrial label printers', 'CCTV yard coverage', 'Core switch redundancy'],
  },
  {
    id: 'smes-commercial',
    name: 'SMEs & Commercial Businesses',
    iconName: 'Briefcase',
    description: 'Cost-effective complete IT AMC covering desktop fleets, NAS storage, firewall security, and Wi-Fi.',
    keyRequirements: ['Predictable annual AMC budget', 'Single point of contact', 'Preventive health visits', 'Helpdesk access'],
  },
];
