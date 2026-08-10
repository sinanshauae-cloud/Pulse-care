'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShieldCheck, PhoneCall, Menu, X, ArrowRight, User } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { siteConfig } from '@/config/site';
import { cn } from '@/lib/utils/cn';
import { EmergencyModal } from '../amc/EmergencyModal';

export const Header = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [emergencyModalOpen, setEmergencyModalOpen] = useState(false);

  const navLinks = [
    { href: '/amc', label: 'Home' },
    { href: '/amc/services', label: 'IT Services' },
    { href: '/amc/sla', label: 'SLA Plans' },
    { href: '/amc/industries', label: 'Industries' },
    { href: '/amc/about', label: 'About' },
    { href: '/amc/contact', label: 'Contact' },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-[#070B14]/85 backdrop-blur-xl transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between gap-4">
            
            {/* Brand Logo */}
            <Link href="/amc" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00F0FF] to-[#0070F3] p-0.5 shadow-lg shadow-[#00F0FF]/20 group-hover:scale-105 transition-transform">
                <div className="w-full h-full bg-[#070B14] rounded-[10px] flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-[#00F0FF]" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold tracking-tight text-white flex items-center gap-1">
                  PULSE<span className="text-[#00F0FF]">CARE</span>
                </span>
                <span className="text-[10px] font-semibold text-slate-400 tracking-widest uppercase -mt-1">
                  IT AMC Solutions
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'px-3.5 py-2 text-sm font-medium rounded-lg transition-colors',
                      isActive
                        ? 'text-[#00F0FF] bg-[#00F0FF]/10 font-semibold'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Actions: Emergency CTA & Client Portal */}
            <div className="hidden sm:flex items-center gap-3">
              <Button
                variant="danger"
                size="sm"
                onClick={() => setEmergencyModalOpen(true)}
                className="gap-1.5 shadow-red-600/30"
              >
                <PhoneCall className="w-3.5 h-3.5 animate-pulse" />
                <span>Emergency IT</span>
              </Button>

              <Link href="/amc/quote">
                <Button variant="primary" size="sm">
                  <span>Get AMC Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </Link>

              <Link href="/amc/portal">
                <Button variant="ghost" size="sm" className="text-slate-400 hover:text-slate-100 gap-1.5">
                  <User className="w-4 h-4 text-slate-400" />
                  <span className="hidden md:inline">Client Portal</span>
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-Over Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-b border-slate-800 bg-[#0F172A] px-4 pt-3 pb-6 space-y-4 animate-in slide-in-from-top duration-200">
            <nav className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'px-4 py-3 rounded-lg text-base font-medium transition-colors',
                    pathname === link.href
                      ? 'text-[#00F0FF] bg-[#00F0FF]/10 font-bold'
                      : 'text-slate-200 hover:bg-slate-800'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="pt-4 border-t border-slate-800 flex flex-col gap-3">
              <Button
                variant="danger"
                size="md"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setEmergencyModalOpen(true);
                }}
                className="w-full justify-center"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Report IT Emergency</span>
              </Button>

              <Link href="/amc/quote" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="primary" size="md" className="w-full justify-center">
                  <span>Request AMC Quote</span>
                </Button>
              </Link>

              <Link href="/amc/portal" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="secondary" size="md" className="w-full justify-center">
                  <span>Client Portal (Coming Soon)</span>
                </Button>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Global Emergency Trigger Modal */}
      <EmergencyModal isOpen={emergencyModalOpen} onClose={() => setEmergencyModalOpen(false)} />
    </>
  );
};
