import React from 'react';
import { Badge } from '@/components/ui/Badge';
import { slaPlansData } from '@/config/sla';
import { SLACard } from './SLACard';

export const SLAPlans = () => {
  return (
    <section id="sla" className="py-20 bg-[#0A0F1D] border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <Badge variant="cyan" className="py-1 px-3">Service Level Agreements</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            SLA Response Targets
          </h2>
          <p className="text-base text-slate-400">
            Clear, contractual response-time targets to guarantee rapid engineer response when your IT infrastructure requires attention.
          </p>
        </div>

        {/* SLA Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {slaPlansData.map((plan) => (
            <SLACard key={plan.id} plan={plan} />
          ))}
        </div>

        <div className="mt-12 p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-center text-xs text-slate-400 max-w-2xl mx-auto">
          ℹ️ All SLA response times represent maximum initial technical acknowledgment and engineer dispatch targets. Custom resolution protocols available for dedicated enterprise contracts.
        </div>

      </div>
    </section>
  );
};
