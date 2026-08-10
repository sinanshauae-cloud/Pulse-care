'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { LeadSchema, LeadOutput } from '@/lib/validation/leadSchema';
import { submitDirectQuoteAction } from '@/server/actions/leadActions';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Alert';
import { ShieldCheck, Send, CheckCircle2 } from 'lucide-react';

export const LeadQuoteForm = () => {
  const [serverStatus, setServerStatus] = useState<{
    type: 'success' | 'danger' | null;
    message: string;
  }>({ type: null, message: '' });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LeadOutput>({
    resolver: zodResolver(LeadSchema),
    defaultValues: {
      fullName: '',
      companyName: '',
      email: '',
      phone: '',
      location: '',
      service: 'COMPLETE_IT_AMC',
      slaPreference: 'STANDARD_24H',
      assetCount: '',
      message: '',
      source: 'PUBLIC_WEBSITE_QUOTE_FORM',
    },
  });

  const onSubmit = async (data: LeadOutput) => {
    setServerStatus({ type: null, message: '' });

    try {
      const response = await submitDirectQuoteAction(data);

      if (response.success) {
        setServerStatus({
          type: 'success',
          message: response.message || 'Quote request submitted successfully!',
        });
        reset();
      } else {
        setServerStatus({
          type: 'danger',
          message: response.message || 'Form validation failed on server. Please verify fields.',
        });
      }
    } catch (err) {
      setServerStatus({
        type: 'danger',
        message: 'An unexpected connection error occurred. Please try again later.',
      });
    }
  };

  const serviceOptions = [
    { value: 'COMPLETE_IT_AMC', label: 'Complete IT AMC (Servers, Network, Workstations)' },
    { value: 'SERVER_AMC', label: 'Server & Storage AMC' },
    { value: 'NETWORK_AMC', label: 'Network Router & Switch AMC' },
    { value: 'FIREWALL_AMC', label: 'Firewall & Network Security AMC' },
    { value: 'DESKTOP_LAPTOP_AMC', label: 'Desktop & Laptop Workstation AMC' },
    { value: 'CCTV_NVR_AMC', label: 'CCTV & NVR Security AMC' },
    { value: 'WIFI_AMC', label: 'Wi-Fi & Access Point AMC' },
    { value: 'UPS_POWER_AMC', label: 'UPS & IT Power System AMC' },
    { value: 'PERIPHERAL_AMC', label: 'Printer & Peripheral AMC' },
    { value: 'OTHER', label: 'Other Infrastructure Requirement' },
  ];

  const slaOptions = [
    { value: 'STANDARD_24H', label: 'Standard — 24-Hour Target Response' },
    { value: 'GOLD_4H', label: 'Gold — 4-Hour Target Response (Recommended)' },
    { value: 'PLATINUM_30MIN', label: 'Platinum — 30-Minute Emergency Response Target' },
    { value: 'NOT_SURE', label: 'Not Sure — Request Infrastructure Audit' },
  ];

  return (
    <div className="w-full max-w-3xl mx-auto rounded-2xl border border-slate-800 bg-[#0F172A]/90 backdrop-blur-xl p-6 sm:p-10 shadow-2xl">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
        <div className="p-2.5 rounded-xl bg-[#00F0FF]/10 border border-[#00F0FF]/20 text-[#00F0FF]">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white tracking-tight">Request IT AMC Proposal</h3>
          <p className="text-sm text-slate-400">Receive a customized SLA scope and asset assessment within 24 hours</p>
        </div>
      </div>

      {serverStatus.type && (
        <Alert variant={serverStatus.type} className="mb-6">
          {serverStatus.message}
        </Alert>
      )}

      {serverStatus.type === 'success' ? (
        <div className="py-8 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500 flex items-center justify-center mx-auto text-emerald-400">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h4 className="text-xl font-bold text-white">Thank You for Reaching Out</h4>
          <p className="text-sm text-slate-300 max-w-md mx-auto">
            Your AMC inquiry has been assigned to a Senior IT Solutions Engineer. We will review your requirements and follow up promptly.
          </p>
          <Button variant="secondary" onClick={() => setServerStatus({ type: null, message: '' })}>
            Submit Another Request
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input
              label="Full Name *"
              placeholder="e.g. Robert Vance"
              error={errors.fullName?.message}
              {...register('fullName')}
            />
            <Input
              label="Company Name *"
              placeholder="e.g. Acme Enterprise Solutions"
              error={errors.companyName?.message}
              {...register('companyName')}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input
              label="Business Email *"
              type="email"
              placeholder="robert@acme.com"
              error={errors.email?.message}
              {...register('email')}
            />
            <Input
              label="Contact Phone *"
              type="tel"
              placeholder="+1 (555) 019-2834"
              error={errors.phone?.message}
              {...register('phone')}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input
              label="Facility / Office Location"
              placeholder="e.g. Downtown Office Park, Bldg B"
              error={errors.location?.message}
              {...register('location')}
            />
            <Input
              label="Estimated Number of IT Assets"
              placeholder="e.g. 15 Servers, 80 Workstations"
              error={errors.assetCount?.message}
              {...register('assetCount')}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Select
              label="Required IT AMC Service Scope *"
              options={serviceOptions}
              error={errors.service?.message}
              {...register('service')}
            />
            <Select
              label="Target SLA Response Requirement *"
              options={slaOptions}
              error={errors.slaPreference?.message}
              {...register('slaPreference')}
            />
          </div>

          <Textarea
            label="Specific Infrastructure Requirements & Scope Notes"
            rows={4}
            placeholder="Tell us about your current pain points, existing server racks, firewall models, or preventive maintenance expectations..."
            error={errors.message?.message}
            {...register('message')}
          />

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-500">
              🔒 Your information is secure. No spam. Server-side encrypted & validated.
            </p>
            <Button
              type="submit"
              variant="glow"
              size="lg"
              isLoading={isSubmitting}
              className="w-full sm:w-auto min-w-[200px]"
            >
              <span>Submit AMC Request</span>
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </form>
      )}
    </div>
  );
};
