'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { PhoneCall, AlertTriangle, Server, Network, ShieldCheck, Wifi, Camera } from 'lucide-react';
import { EmergencyModal } from './EmergencyModal';
import { siteConfig } from '@/config/site';

export const EmergencyCTA = () => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <section className="py-16 bg-gradient-to-r from-red-950/60 via-[#0F172A] to-slate-950 border-y border-red-800/40 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            
            <div className="space-y-4 max-w-2xl text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 text-red-400 border border-red-500/30 text-xs font-semibold uppercase tracking-wide">
                <AlertTriangle className="w-3.5 h-3.5 animate-pulse" />
                <span>Immediate Technical Dispatch</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Critical IT Issue? Get Support Fast.
              </h2>

              <p className="text-sm text-slate-300 leading-relaxed">
                Server down, core switch offline, or firewall crash? Trigger an instant Platinum Emergency Incident for rapid on-site or remote escalation.
              </p>

              {/* Emergency Examples Tags */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1 text-xs text-slate-300">
                {[
                  { label: 'Server Down', icon: Server },
                  { label: 'Network Down', icon: Network },
                  { label: 'Firewall Failure', icon: ShieldCheck },
                  { label: 'Wi-Fi Offline', icon: Wifi },
                  { label: 'CCTV Offline', icon: Camera },
                ].map((item, idx) => {
                  const ItemIcon = item.icon;
                  return (
                    <span key={idx} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-900/90 border border-slate-800">
                      <ItemIcon className="w-3.5 h-3.5 text-red-400" />
                      <span>{item.label}</span>
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full lg:w-auto">
              <Button
                variant="danger"
                size="lg"
                onClick={() => setModalOpen(true)}
                className="w-full sm:w-auto gap-2 text-base px-8 py-4 glow-red"
              >
                <PhoneCall className="w-5 h-5 animate-pulse" />
                <span>Report IT Emergency</span>
              </Button>

              <div className="text-center sm:text-left">
                <div className="text-[11px] text-slate-400 uppercase tracking-wider">Hotline Direct</div>
                <div className="text-lg font-mono font-bold text-white">{siteConfig.contact.emergencyPhone}</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <EmergencyModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
};
