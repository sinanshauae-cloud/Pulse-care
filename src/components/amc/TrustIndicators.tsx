import React from 'react';
import { Clock, ShieldAlert, Cpu, Wrench } from 'lucide-react';

export const TrustIndicators = () => {
  const indicators = [
    {
      icon: Clock,
      title: 'Guaranteed SLA Targets',
      desc: 'Tiered response matrices from 24 hours down to 30-minute rapid emergency dispatch.',
    },
    {
      icon: Wrench,
      title: 'Preventive Audits',
      desc: 'Scheduled monthly and quarterly hardware cleaning, patch management, and health reports.',
    },
    {
      icon: Cpu,
      title: 'Full Stack IT Scope',
      desc: 'Servers, core networks, firewalls, Wi-Fi APs, UPS batteries, and workstation fleets.',
    },
    {
      icon: ShieldAlert,
      title: 'Emergency On-Site Team',
      desc: 'Direct escalation path to senior infrastructure engineers when critical outages strike.',
    },
  ];

  return (
    <section className="py-12 bg-[#0B132B] border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {indicators.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div
                key={idx}
                className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 flex items-start gap-4 hover:border-[#00F0FF]/30 transition-colors"
              >
                <div className="p-3 rounded-lg bg-[#00F0FF]/10 text-[#00F0FF] shrink-0">
                  <IconComponent className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white mb-1">{item.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
