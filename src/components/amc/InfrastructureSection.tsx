import React from 'react';
import { Badge } from '@/components/ui/Badge';
import { Server, ShieldCheck, Network, Cpu, HardDrive, Zap } from 'lucide-react';

export const InfrastructureSection = () => {
  return (
    <section className="py-20 bg-[#0A0F1D] border-y border-slate-800/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Description */}
          <div className="lg:col-span-6 space-y-6">
            <Badge variant="cyan" className="py-1 px-3">Full-Spectrum Hardware Coverage</Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Server Room & Network Rack Maintenance Architecture
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              We manage the end-to-end physical and logical infrastructure that powers your business operations. From structured patch panels to enterprise RAID storage, our AMC ensures total environment hygiene.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-[#00F0FF] font-bold text-sm">
                  <Server className="w-4 h-4" />
                  <span>Rack & Blade Servers</span>
                </div>
                <p className="text-xs text-slate-400">Dell PowerEdge, HPE ProLiant, Lenovo ThinkSystem hardware maintenance & firmware updates.</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-[#00F0FF] font-bold text-sm">
                  <Network className="w-4 h-4" />
                  <span>Core Switches & Routers</span>
                </div>
                <p className="text-xs text-slate-400">Cisco Catalyst, Aruba, Juniper core switch management, VLANs & optical link audits.</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-[#00F0FF] font-bold text-sm">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Perimeter Security</span>
                </div>
                <p className="text-xs text-slate-400">Palo Alto Networks, FortiGate, SonicWall Next-Gen Firewall policy cleaning & IPS updates.</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-[#00F0FF] font-bold text-sm">
                  <Zap className="w-4 h-4" />
                  <span>UPS & Power Conditioning</span>
                </div>
                <p className="text-xs text-slate-400">APC, Eaton 3-phase online UPS battery load testing, PDU health & SNMP alert setup.</p>
              </div>
            </div>
          </div>

          {/* Graphical Rack Visual */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-slate-800 bg-[#070B14] p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3 text-xs font-mono text-slate-400">
                <span>RACK-01 // SERVER ROOM ALPHA</span>
                <span className="text-[#00F0FF]">42U ENCLOSURE MONITORED</span>
              </div>

              {/* Rack Slots Simulation */}
              <div className="space-y-2">
                {[
                  { name: 'Core Firewall Stack (Palo Alto HA Cluster)', status: 'ACTIVE IPS', color: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-400', icon: ShieldCheck },
                  { name: 'Core Switch 48-Port Fiber SFP+ Distribution', status: '10G LINK OK', color: 'border-[#00F0FF]/40 bg-[#00F0FF]/10 text-[#00F0FF]', icon: Network },
                  { name: 'Primary Storage Array (SAN / NAS RAID 10)', status: 'HEALTHY', color: 'border-[#00F0FF]/40 bg-[#00F0FF]/10 text-[#00F0FF]', icon: HardDrive },
                  { name: 'Application Server Node 01 (VMware ESXi)', status: '0.2% ECC ERR', color: 'border-[#00F0FF]/40 bg-[#00F0FF]/10 text-[#00F0FF]', icon: Cpu },
                  { name: 'Backup Server Node 02 (Veeam Vault)', status: 'SYNCED', color: 'border-emerald-500/40 bg-emerald-950/20 text-emerald-400', icon: Server },
                  { name: 'Online UPS Power Supply 6000VA (Battery Bank)', status: 'LOAD 42%', color: 'border-amber-500/40 bg-amber-950/20 text-amber-400', icon: Zap },
                ].map((slot, idx) => {
                  const SlotIcon = slot.icon;
                  return (
                    <div key={idx} className={`p-3 rounded-lg border flex items-center justify-between font-mono text-xs ${slot.color}`}>
                      <div className="flex items-center gap-2.5">
                        <SlotIcon className="w-4 h-4" />
                        <span className="font-semibold">{slot.name}</span>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-black/40">{slot.status}</span>
                    </div>
                  );
                })}
              </div>

              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-400 flex items-center justify-between">
                <span>Structured Cabling & Cable Hygiene</span>
                <span className="text-[#00F0FF] font-semibold">Cat6A / Single-Mode Fiber</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
