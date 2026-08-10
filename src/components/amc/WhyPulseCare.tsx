import React from 'react';
import { Badge } from '@/components/ui/Badge';
import { UserCheck, ClipboardCheck, Clock, ShieldCheck, HeartHandshake, Layers } from 'lucide-react';

export const WhyPulseCare = () => {
  const points = [
    {
      title: 'Dedicated Infrastructure Engineers',
      icon: UserCheck,
      desc: 'Certified engineers specializing exclusively in enterprise servers, Cisco/Aruba networking, Palo Alto security, and Windows/Linux systems.',
    },
    {
      title: 'Strict PM Checklists',
      icon: ClipboardCheck,
      desc: 'Preventive maintenance is conducted on a rigorous schedule with structured checklists for RAID health, thermals, and software patches.',
    },
    {
      title: 'SLA Accountability',
      icon: Clock,
      desc: 'Response targets backed by formal service level agreements so your IT emergencies receive top operational priority.',
    },
    {
      title: 'Single Vendor Accountable',
      icon: ShieldCheck,
      desc: 'No finger-pointing between server, network, and firewall providers. PulseCare takes total ownership of your IT ecosystem.',
    },
    {
      title: 'Transparent Reporting',
      icon: Layers,
      desc: 'Receive comprehensive monthly service reports detailing open tickets, resolved outages, asset health, and upcoming PM visits.',
    },
    {
      title: 'Exclusive IT AMC Focus',
      icon: HeartHandshake,
      desc: 'We are 100% focused on corporate IT infrastructure, networks, and workplace technology with zero domain clutter.',
    },
  ];

  return (
    <section className="py-20 bg-[#0A0F1D] border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <Badge variant="cyan" className="py-1 px-3">Why Choose PulseCare</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Built for Corporate IT Reliability
          </h2>
          <p className="text-base text-slate-400">
            We deliver the engineering discipline, preventive protocols, and rapid emergency dispatch required by modern enterprise IT teams.
          </p>
        </div>

        {/* Points Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {points.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl border border-slate-800 bg-slate-900/50 space-y-3 hover:border-[#00F0FF]/30 transition-all"
              >
                <div className="p-3 rounded-xl bg-[#00F0FF]/10 text-[#00F0FF] w-fit">
                  <IconComponent className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">{item.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
