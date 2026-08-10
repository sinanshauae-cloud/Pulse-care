import { z } from 'zod';

export const ServiceCategoryEnum = z.enum([
  'SERVER_AMC',
  'NETWORK_AMC',
  'FIREWALL_AMC',
  'DESKTOP_LAPTOP_AMC',
  'CCTV_NVR_AMC',
  'WIFI_AMC',
  'UPS_POWER_AMC',
  'PERIPHERAL_AMC',
  'COMPLETE_IT_AMC',
  'OTHER',
]);

export const SLAPreferenceEnum = z.enum([
  'STANDARD_24H',
  'GOLD_4H',
  'PLATINUM_30MIN',
  'NOT_SURE',
]);

export const LeadSchema = z.object({
  fullName: z
    .string()
    .min(2, 'Full name must be at least 2 characters')
    .max(100, 'Full name exceeds maximum length'),
  companyName: z
    .string()
    .min(2, 'Company name must be at least 2 characters')
    .max(100, 'Company name exceeds maximum length'),
  email: z.string().email('Please enter a valid business email address'),
  phone: z
    .string()
    .min(7, 'Phone number must be at least 7 digits')
    .max(25, 'Phone number exceeds maximum length')
    .regex(/^[\d\s+\-()]+$/, 'Phone number contains invalid characters'),
  location: z.string().max(200, 'Location description is too long').optional().or(z.literal('')),
  service: ServiceCategoryEnum.default('COMPLETE_IT_AMC'),
  slaPreference: SLAPreferenceEnum.default('STANDARD_24H'),
  assetCount: z.string().max(100, 'Asset count text is too long').optional().or(z.literal('')),
  message: z
    .string()
    .max(2000, 'Message cannot exceed 2,000 characters')
    .optional()
    .or(z.literal('')),
  source: z.string().default('PUBLIC_WEBSITE'),
});

/** Input type — what the form field values look like (defaults may be undefined) */
export type LeadInput = z.input<typeof LeadSchema>;

/** Output type — resolved values after Zod applies defaults */
export type LeadOutput = z.output<typeof LeadSchema>;
