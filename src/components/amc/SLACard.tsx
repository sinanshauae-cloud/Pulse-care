import React from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { SLAPlanItem } from '@/config/sla';
import { Clock, ShieldAlert, Zap, CheckCircle2, ArrowRight } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Clock,
  ShieldAlert,
  Zap,
};

export const SLACard = ({ plan }: { plan: SLAPlanItem }) => {
  const IconComponent = iconMap[plan.iconName] || Clock;

  return (
    <Card
      variant={plan.isPopular ? 'interactive' : 'glass'}
      className={`relative flex flex-col justify-between h-full ${
        plan.isPopular ? 'border-[#00F0FF]/50 glow-cyan ring-1 ring-[#00F0FF]/30' : ''
      }`}
    >
      {plan.badge && (
        <div className="absolute top-4 right-4">
          <Badge variant={plan.isPopular ? 'cyan' : 'coral'}>{plan.badge}</Badge>
        </div>
      )}

      <CardHeader>
        <div className="p-3 rounded-xl bg-[#00F0FF]/10 text-[#00F0FF] w-fit mb-3">
          <IconComponent className="w-6 h-6" />
        </div>
        <CardTitle className="text-2xl font-bold tracking-tight">{plan.name}</CardTitle>
        
        {/* SLA Target Warning / Clarity Note */}
        <div className="mt-2 text-lg font-extrabold text-[#00F0FF] flex items-center gap-1.5 font-mono">
          <span>{plan.responseTime}</span>
        </div>

        <CardDescription className="text-xs mt-2">{plan.description}</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4 flex-1">
        <div className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800 text-[11px] text-slate-400">
          ⚠️ Response-time targets indicate maximum acknowledgment & initial engineer dispatch window.
        </div>

        <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Plan Deliverables</div>
        <ul className="space-y-2 text-xs text-slate-300">
          {plan.features.map((feat, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#00F0FF] shrink-0 mt-0.5" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter className="flex flex-col items-stretch pt-4 border-t border-slate-800/80 gap-3">
        <div className="text-xs text-slate-400 text-center italic">{plan.targetAudience}</div>
        <Link href="/amc/quote">
          <Button variant={plan.isPopular ? 'glow' : 'secondary'} size="md" className="w-full justify-center gap-2">
            <span>Select {plan.name} SLA Plan</span>
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};
