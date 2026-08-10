'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Dialog } from '@/components/ui/Dialog';
import { ITServiceItem } from '@/config/services';
import { Server, Network, ShieldCheck, Laptop, Camera, Wifi, Zap, Printer, CheckCircle2, ArrowRight } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Server,
  Network,
  ShieldCheck,
  Laptop,
  Camera,
  Wifi,
  Zap,
  Printer,
};

export const ServiceCard = ({ service }: { service: ITServiceItem }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const IconComponent = iconMap[service.iconName] || Server;

  return (
    <>
      <Card variant="interactive" className="flex flex-col justify-between h-full">
        <CardHeader>
          <div className="flex items-center justify-between mb-3">
            <div className="p-3 rounded-xl bg-[#00F0FF]/10 text-[#00F0FF] border border-[#00F0FF]/20">
              <IconComponent className="w-6 h-6" />
            </div>
            <Badge variant="slate">IT AMC</Badge>
          </div>
          <CardTitle className="text-lg font-bold">{service.title}</CardTitle>
          <CardDescription className="line-clamp-2">{service.shortDesc}</CardDescription>
        </CardHeader>

        <CardContent className="space-y-3 flex-1">
          <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Key Maintenance Scope</div>
          <ul className="space-y-2 text-xs text-slate-400">
            {service.features.slice(0, 3).map((feat, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#00F0FF] shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </CardContent>

        <CardFooter className="pt-2 gap-2">
          <Button variant="secondary" size="sm" onClick={() => setModalOpen(true)} className="flex-1 text-xs">
            View Scope Details
          </Button>
          <Link href="/amc/quote">
            <Button variant="outline" size="sm" className="px-3 text-xs">
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
        </CardFooter>
      </Card>

      {/* Service Scope Detail Modal */}
      <Dialog
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={service.title}
        description="Detailed Maintenance Scope & Preventive Inspection Protocol"
      >
        <div className="space-y-6 text-sm text-slate-300">
          <p className="leading-relaxed">{service.fullDesc}</p>

          <div>
            <h4 className="text-xs font-bold text-[#00F0FF] uppercase tracking-wider mb-2">Included Features & Support</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {service.features.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-[#00F0FF] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2">Preventive Maintenance Checklist</h4>
            <div className="flex flex-wrap gap-2">
              {service.preventiveChecks.map((chk, idx) => (
                <Badge key={idx} variant="emerald" className="normal-case font-normal text-xs py-1">
                  ✓ {chk}
                </Badge>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-4">
            <Link href="/amc/quote" onClick={() => setModalOpen(false)} className="w-full">
              <Button variant="glow" size="md" className="w-full justify-center">
                Include in AMC Quote
              </Button>
            </Link>
          </div>
        </div>
      </Dialog>
    </>
  );
};
