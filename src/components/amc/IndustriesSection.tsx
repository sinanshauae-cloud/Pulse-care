import React from 'react';
import { Badge } from '@/components/ui/Badge';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { industriesData } from '@/config/industries';
import { Building2, Store, GraduationCap, Hotel, Truck, Briefcase, CheckCircle2 } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Building2,
  Store,
  GraduationCap,
  Hotel,
  Truck,
  Briefcase,
};

export const IndustriesSection = () => {
  return (
    <section id="industries" className="py-20 bg-[#070B14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <Badge variant="cyan" className="py-1 px-3">Industry Alignment</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Tailored IT AMC for Sector Demands
          </h2>
          <p className="text-base text-slate-400">
            Different industries have unique uptime requirements. We tailor AMC SLAs and preventive schedules specifically to your operational workflow.
          </p>
        </div>

        {/* Industry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industriesData.map((ind) => {
            const IconComponent = iconMap[ind.iconName] || Building2;
            return (
              <Card key={ind.id} variant="interactive" className="h-full flex flex-col justify-between">
                <CardHeader>
                  <div className="w-12 h-12 rounded-xl bg-[#00F0FF]/10 text-[#00F0FF] border border-[#00F0FF]/20 flex items-center justify-center mb-3">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl font-bold">{ind.name}</CardTitle>
                  <CardDescription>{ind.description}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-3 pt-0">
                  <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Critical Priorities</div>
                  <ul className="space-y-1.5 text-xs text-slate-400">
                    {ind.keyRequirements.map((req, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#00F0FF] shrink-0" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>

      </div>
    </section>
  );
};
