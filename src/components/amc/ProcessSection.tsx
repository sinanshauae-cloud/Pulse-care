import React from 'react';
import { Badge } from '@/components/ui/Badge';
import { Search, FileText, Tag, ShieldCheck } from 'lucide-react';

export const ProcessSection = () => {
  const steps = [
    {
      step: '01',
      title: 'Infrastructure Audit',
      icon: Search,
      desc: 'Our engineers conduct an on-site physical and network audit to document your servers, firewalls, switches, UPS units, and workstation fleet.',
    },
    {
      step: '02',
      title: 'Custom AMC Proposal',
      icon: FileText,
      desc: 'We structure an AMC agreement matching your operational budget, defining custom SLA response targets and preventive maintenance cadence.',
    },
    {
      step: '03',
      title: 'Asset Tagging & Baseline',
      icon: Tag,
      desc: 'Every hardware asset is cataloged with a unique tag number. Network switches and servers are logged into our SLA monitoring system.',
    },
    {
      step: '04',
      title: 'SLA Dispatch & PM Visits',
      icon: ShieldCheck,
      desc: 'Enjoy uninterrupted business operations with scheduled monthly preventive maintenance visits and instant SLA emergency dispatch.',
    },
  ];

  return (
    <section className="py-20 bg-[#070B14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <Badge variant="cyan" className="py-1 px-3">How It Works</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Streamlined Onboarding & Maintenance
          </h2>
          <p className="text-base text-slate-400">
            From initial asset inventory to continuous SLA support, our 4-step onboarding process establishes complete control over your IT environment.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div
                key={idx}
                className="relative rounded-2xl border border-slate-800 bg-slate-900/60 p-6 space-y-4 hover:border-[#00F0FF]/30 transition-all group"
              >
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-[#00F0FF]/10 text-[#00F0FF] border border-[#00F0FF]/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <span className="text-3xl font-extrabold font-mono text-slate-700 group-hover:text-[#00F0FF]/40 transition-colors">
                    {item.step}
                  </span>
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
