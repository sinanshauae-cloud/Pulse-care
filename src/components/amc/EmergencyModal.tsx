'use client';

import React, { useState } from 'react';
import { Dialog } from '@/components/ui/Dialog';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { PhoneCall, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { submitDirectQuoteAction } from '@/server/actions/leadActions';
import { siteConfig } from '@/config/site';

export interface EmergencyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EmergencyModal = ({ isOpen, onClose }: EmergencyModalProps) => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    phone: '',
    email: '',
    emergencyType: 'Server Down',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const res = await submitDirectQuoteAction({
        fullName: formData.fullName,
        companyName: formData.companyName,
        phone: formData.phone,
        email: formData.email,
        service: 'COMPLETE_IT_AMC',
        slaPreference: 'PLATINUM_30MIN',
        message: `🚨 EMERGENCY IT ISSUE (${formData.emergencyType}): ${formData.message}`,
        source: 'EMERGENCY_SUPPORT_MODAL',
      });

      if (res.success) {
        setSuccess(true);
      } else {
        setErrorMsg(res.message || 'Failed to trigger emergency request. Please call directly.');
      }
    } catch (err) {
      setErrorMsg('An unexpected error occurred. Please call our hotline immediately.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="🚨 Emergency IT Incident Report"
      description="30-Minute Target Response for Critical Infrastructure Outages"
    >
      {success ? (
        <div className="py-6 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500 flex items-center justify-center mx-auto text-emerald-400">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-bold text-white">Emergency Alert Dispatched!</h3>
          <p className="text-sm text-slate-300 max-w-md mx-auto">
            Your high-priority ticket has been logged and assigned to our Platinum Emergency Ops team.
          </p>
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-left text-sm space-y-2">
            <div className="font-semibold text-[#00F0FF]">Immediate Phone Escalation:</div>
            <div className="text-lg font-mono font-bold text-red-400">{siteConfig.contact.emergencyPhone}</div>
          </div>
          <Button variant="secondary" size="md" onClick={onClose} className="w-full">
            Close Window
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="p-3 rounded-lg bg-red-950/40 border border-red-800/60 text-red-300 text-xs flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>Use this form for severe outages (Server Crash, Core Network Down, Firewall Failure).</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Full Name *"
              required
              placeholder="e.g. David Miller"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            />
            <Input
              label="Company Name *"
              required
              placeholder="e.g. Apex Tech Corp"
              value={formData.companyName}
              onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Direct Phone Number *"
              required
              type="tel"
              placeholder="+1 (555) 999-0000"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
            <Input
              label="Work Email *"
              required
              type="email"
              placeholder="david@apex.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 tracking-wider uppercase block mb-1.5">
              Select Emergency Criticality *
            </label>
            <select
              className="w-full rounded-lg bg-slate-950/80 border border-slate-800 px-3.5 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-red-500"
              value={formData.emergencyType}
              onChange={(e) => setFormData({ ...formData, emergencyType: e.target.value })}
            >
              <option value="Server Down">Server Down / Storage RAID Failure</option>
              <option value="Network Outage">Core Switch / Router Network Outage</option>
              <option value="Firewall Failure">Firewall Security / VPN Failure</option>
              <option value="Wi-Fi Down">Complete Wi-Fi Infrastructure Failure</option>
              <option value="CCTV Offline">CCTV / Security NVR Recording Offline</option>
              <option value="Other Emergency">Other Critical IT Emergency</option>
            </select>
          </div>

          <Textarea
            label="Brief Description of Failure *"
            required
            rows={3}
            placeholder="Describe affected IP subnets, server rack names, or offline symptoms..."
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          />

          {errorMsg && <div className="text-xs text-red-400 font-medium">{errorMsg}</div>}

          <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
            <Button type="submit" variant="danger" size="lg" isLoading={loading} className="w-full sm:w-auto flex-1 gap-2">
              <PhoneCall className="w-4 h-4 animate-pulse" />
              <span>Dispatch Emergency Response</span>
            </Button>
            <Button type="button" variant="ghost" size="lg" onClick={onClose} className="w-full sm:w-auto">
              Cancel
            </Button>
          </div>
        </form>
      )}
    </Dialog>
  );
};
