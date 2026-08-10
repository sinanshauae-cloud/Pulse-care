import { prisma } from '@/lib/db';
import { LeadInput } from '@/lib/validation/leadSchema';
import { Lead, LeadStatus, ServiceCategory, SLAPreference } from '@prisma/client';

export interface CreateLeadDTO extends LeadInput {
  ipAddress?: string;
  userAgent?: string;
}

export class LeadRepository {
  async createLead(dto: CreateLeadDTO): Promise<Lead> {
    return await prisma.lead.create({
      data: {
        fullName: dto.fullName,
        companyName: dto.companyName,
        email: dto.email.toLowerCase().trim(),
        phone: dto.phone,
        location: dto.location || null,
        service: dto.service as ServiceCategory,
        slaPreference: dto.slaPreference as SLAPreference,
        assetCount: dto.assetCount || null,
        message: dto.message || null,
        source: dto.source || 'PUBLIC_WEBSITE',
        ipAddress: dto.ipAddress || null,
        userAgent: dto.userAgent || null,
        status: LeadStatus.NEW,
      },
    });
  }

  async findByEmail(email: string): Promise<Lead[]> {
    return await prisma.lead.findMany({
      where: { email: email.toLowerCase().trim() },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(id: string): Promise<Lead | null> {
    return await prisma.lead.findUnique({
      where: { id },
    });
  }

  async updateStatus(id: string, status: LeadStatus): Promise<Lead> {
    return await prisma.lead.update({
      where: { id },
      data: { status },
    });
  }
}

export const leadRepository = new LeadRepository();
