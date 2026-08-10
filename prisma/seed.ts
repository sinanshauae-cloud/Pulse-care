import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Starting PulseCare AMC database seed...');

  const lead1 = await prisma.lead.upsert({
    where: { id: 'seed-lead-001' },
    update: {},
    create: {
      id: 'seed-lead-001',
      fullName: 'Alexander Wright',
      companyName: 'Apex Enterprise Solutions',
      email: 'alexander@apexenterprise.com',
      phone: '+1 (555) 234-5678',
      location: 'Downtown Tech Hub, Building 4',
      service: 'COMPLETE_IT_AMC',
      slaPreference: 'PLATINUM_30MIN',
      assetCount: '50-100 IT Assets',
      message:
        'Looking for a comprehensive 24/7 IT AMC contract covering 12 rack servers, Palo Alto firewalls, and 60 workstations.',
      status: 'NEW',
      source: 'PUBLIC_WEBSITE',
    },
  });

  const lead2 = await prisma.lead.upsert({
    where: { id: 'seed-lead-002' },
    update: {},
    create: {
      id: 'seed-lead-002',
      fullName: 'Sarah Lin',
      companyName: 'LogiGlobal Logistics',
      email: 'slin@logiglobal.org',
      phone: '+1 (555) 987-6543',
      location: 'Warehouse District, Hub B',
      service: 'NETWORK_AMC',
      slaPreference: 'GOLD_4H',
      assetCount: '20-50 Assets',
      message:
        'Require quarterly preventive maintenance and 4-hour SLA response for Cisco core switches and Wi-Fi access points.',
      status: 'QUALIFIED',
      source: 'EMERGENCY_SUPPORT_CTA',
    },
  });

  console.log(`✅ Seeded ${lead1.companyName} and ${lead2.companyName} sample leads successfully.`);
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
