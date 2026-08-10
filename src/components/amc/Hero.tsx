'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ShieldCheck, PhoneCall, ArrowRight, Server, Activity, CheckCircle2 } from 'lucide-react';
import { EmergencyModal } from './EmergencyModal';

export const Hero = () => {
  const [emergencyOpen, setEmergencyOpen] = useState(false);

  return (
    <>
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-32 bg-[#070B14] tech-grid-bg">
        {/* Glow backdrop effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00F0FF]/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-[#0070F3]/15 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Hero Column */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              
              <div className="inline-flex items-center gap-2">
                <Badge variant="cyan" className="py-1 px-3 text-xs gap-1.5 font-mono shadow-sm">
                  <Activity className="w-3.5 h-3.5 animate-pulse text-[#00F0FF]" />
                  <span>Enterprise IT AMC & Infrastructure Support</span>
                </Badge>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
                Reliable IT Infrastructure.{' '}
                <span className="gradient-heading-cyan block mt-1">Uninterrupted Business.</span>
              </h1>

              <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Comprehensive IT Annual Maintenance Contracts, preventive maintenance, emergency support, and SLA-based technical services for modern businesses.
              </p>

              {/* CTAs */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link href="/amc/quote">
                  <Button variant="glow" size="lg" className="w-full sm:w-auto text-base">
                    <span>Request AMC Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>

                <Button
                  variant="danger"
                  size="lg"
                  onClick={() => setEmergencyOpen(true)}
                  className="w-full sm:w-auto text-base gap-2"
                >
                  <PhoneCall className="w-4 h-4 animate-pulse" />
                  <span>Get Emergency Support</span>
                </Button>
              </div>

              {/* Feature Checklist */}
              <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left max-w-xl mx-auto lg:mx-0 border-t border-slate-800/80">
                {[
                  'SLA-Based Support',
                  'Preventive Maintenance',
                  'Emergency Response',
                  'IT Infrastructure Scope',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-[#00F0FF] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Interactive Visual Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl border border-slate-800 bg-[#0F172A]/80 backdrop-blur-xl p-6 shadow-2xl space-y-6 glow-cyan">
                
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
                    <span className="text-sm font-bold text-white tracking-wide uppercase">NOC Operational Status</span>
                  </div>
                  <Badge variant="emerald">ALL SYSTEMS ONLINE</Badge>
                </div>

                {/* Live Metric Rows */}
                <div className="space-y-3">
                  <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Server className="w-5 h-5 text-[#00F0FF]" />
                      <div>
                        <div className="text-xs font-semibold text-slate-200">Server & Network AMC</div>
                        <div className="text-[11px] text-slate-400">RAID, Switches, Patching</div>
                      </div>
                    </div>
                    <span className="text-xs font-mono text-emerald-400 font-bold">100% Target SLA</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <ShieldCheck className="w-5 h-5 text-[#00F0FF]" />
                      <div>
                        <div className="text-xs font-semibold text-slate-200">Firewall & Security</div>
                        <div className="text-[11px] text-slate-400">Palo Alto, Fortinet, VPN</div>
                      </div>
                    </div>
                    <span className="text-xs font-mono text-[#00F0FF] font-bold">Active Shield</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Activity className="w-5 h-5 text-red-400" />
                      <div>
                        <div className="text-xs font-semibold text-slate-200">Emergency Dispatch Target</div>
                        <div className="text-[11px] text-slate-400">Platinum Response Window</div>
                      </div>
                    </div>
                    <span className="text-xs font-mono text-red-400 font-bold">30-Min Target</span>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-[#00F0FF]/10 border border-[#00F0FF]/20 text-center text-xs text-[#00F0FF] font-medium">
                  ⚡ Single point of accountability for all hardware & network assets.
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <EmergencyModal isOpen={emergencyOpen} onClose={() => setEmergencyOpen(false)} />
    </>
  );
};
