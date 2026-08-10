import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '@/config/site';

export const Footer = () => {
  return (
    <footer className="w-full border-t border-slate-800 bg-[#050810] text-slate-400 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/amc" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#00F0FF] to-[#0070F3] p-0.5">
                <div className="w-full h-full bg-[#070B14] rounded-[10px] flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-[#00F0FF]" />
                </div>
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">
                PULSE<span className="text-[#00F0FF]">CARE</span> AMC
              </span>
            </Link>

            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              Enterprise IT Annual Maintenance Contracts, server room support, network security management, preventive audits, and guaranteed SLA technical dispatch.
            </p>

            <div className="pt-2 text-xs text-slate-500 font-mono border-t border-slate-900">
              STRICT SCOPE: IT Infrastructure, Server Racks, Networks, Firewalls, CCTV & Workplace Technology Only.
            </div>
          </div>

          {/* IT Services Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">IT AMC Scope</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/amc/services" className="hover:text-[#00F0FF] transition-colors">Server AMC</Link></li>
              <li><Link href="/amc/services" className="hover:text-[#00F0FF] transition-colors">Network & Switch AMC</Link></li>
              <li><Link href="/amc/services" className="hover:text-[#00F0FF] transition-colors">Firewall Security</Link></li>
              <li><Link href="/amc/services" className="hover:text-[#00F0FF] transition-colors">Desktop & Laptop Support</Link></li>
              <li><Link href="/amc/services" className="hover:text-[#00F0FF] transition-colors">CCTV & NVR AMC</Link></li>
              <li><Link href="/amc/services" className="hover:text-[#00F0FF] transition-colors">Wi-Fi & AP AMC</Link></li>
              <li><Link href="/amc/services" className="hover:text-[#00F0FF] transition-colors">UPS & IT Power AMC</Link></li>
            </ul>
          </div>

          {/* SLA & Industries */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">SLA Targets & Portals</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/amc/sla" className="hover:text-[#00F0FF] transition-colors">Standard 24h Response</Link></li>
              <li><Link href="/amc/sla" className="hover:text-[#00F0FF] transition-colors">Gold 4h Response SLA</Link></li>
              <li><Link href="/amc/sla" className="hover:text-[#00F0FF] transition-colors">Platinum 30-Min Emergency</Link></li>
              <li><Link href="/amc/industries" className="hover:text-[#00F0FF] transition-colors">Corporate Offices</Link></li>
              <li><Link href="/amc/industries" className="hover:text-[#00F0FF] transition-colors">Retail & Multi-Location</Link></li>
              <li><Link href="/amc/portal" className="text-[#00F0FF] flex items-center gap-1 hover:underline">Client Portal Login <ArrowUpRight className="w-3 h-3" /></Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Direct Dispatch</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#00F0FF] shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-white">{siteConfig.contact.phone}</div>
                  <div className="text-xs text-red-400">Emergency: {siteConfig.contact.emergencyPhone}</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#00F0FF] shrink-0" />
                <span>{siteConfig.contact.email}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#00F0FF] shrink-0 mt-1" />
                <span className="text-xs">{siteConfig.contact.address}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} PulseCare AMC Solutions. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/amc/about" className="hover:text-slate-300">About PulseCare</Link>
            <Link href="/amc/contact" className="hover:text-slate-300">Support & Contact</Link>
            <Link href="/amc/sla" className="hover:text-slate-300">SLA Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
