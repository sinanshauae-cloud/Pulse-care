'use client';

import React, { useState } from 'react';
import { servicesData } from '@/config/services';
import { ServiceCard } from './ServiceCard';
import { Badge } from '@/components/ui/Badge';

export const ServicesSection = () => {
  const [filter, setFilter] = useState<string>('ALL');

  const filteredServices =
    filter === 'ALL'
      ? servicesData
      : servicesData.filter((s) => s.category.includes(filter));

  return (
    <section id="services" className="py-20 bg-[#070B14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <Badge variant="cyan" className="py-1 px-3">IT Infrastructure Services</Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Comprehensive IT AMC Coverage
          </h2>
          <p className="text-base text-slate-400">
            Dedicated Annual Maintenance Contracts designed to eliminate unplanned downtime across server rooms, networks, firewalls, and workplace IT devices.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {[
            { id: 'ALL', label: 'All Services (8)' },
            { id: 'SERVER', label: 'Server & Storage' },
            { id: 'NETWORK', label: 'Network & Firewall' },
            { id: 'DESKTOP', label: 'Workstation & Laptops' },
            { id: 'CCTV', label: 'CCTV & Wi-Fi' },
            { id: 'UPS', label: 'UPS & Power' },
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => setFilter(btn.id)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                filter === btn.id
                  ? 'bg-[#00F0FF] text-[#070B14] shadow-md shadow-[#00F0FF]/20'
                  : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

      </div>
    </section>
  );
};
