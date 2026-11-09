'use client';

import React from 'react';
import QuotationCalculator from '@/components/QuotationCalculator';
import { 
  Calculator, 
  FileText, 
  HelpCircle, 
  CheckCircle, 
  Building2, 
  Award, 
  ShieldCheck,
  Phone
} from 'lucide-react';
import { PROFILE_DATA } from '@/data/profileData';
import { ScrollReveal, StaggerContainer, StaggerItem, ScrollScale } from '@/components/ScrollAnimations';

export default function QuotationPage() {
  return (
    <div className="space-y-12 sm:space-y-16 pb-20 overflow-hidden">
      
      {/* PAGE HEADER: Institutional Procurement & Tender Seal Hero (Compact Edition) */}
      <section className="relative bg-gradient-to-br from-[#060D17] via-[#091627] to-[#0D1E34] text-white py-10 sm:py-14 border-b border-white/10 overflow-hidden">
        {/* Subtle grid pattern & glows */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-40" />
        <div className="absolute top-0 right-10 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left 7 Cols: Narrative & Compliance */}
            <div className="lg:col-span-7 space-y-4">
              <ScrollReveal direction="up">
                <div className="inline-flex items-center gap-2 bg-amber-400/10 text-amber-300 border border-amber-400/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider font-mono">
                  <Calculator className="w-3.5 h-3.5 text-amber-400" />
                  <span>Procurement Desk & Official Estimates</span>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.08}>
                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-black tracking-tight leading-tight text-white">
                  Instant Program Quotation & <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 bg-clip-text text-transparent">Formal Invoicing</span>
                </h1>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.16}>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-xl">
                  Generate an immediate, verified cost estimate for your school, corporate department, or state ministry. Download or print an official proposal ready for executive committee, board, or tender approval.
                </p>
              </ScrollReveal>

              {/* Compliance Badges */}
              <ScrollReveal direction="up" delay={0.3}>
                <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs">
                  <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 text-slate-200 px-3 py-1.5 rounded-xl font-medium">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Public Sector & MOE Circular Compliant</span>
                  </span>
                  <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 text-slate-200 px-3 py-1.5 rounded-xl font-medium">
                    <Building2 className="w-4 h-4 text-amber-400" />
                    <span>Corporate Bank Transfer Ready</span>
                  </span>
                  <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 text-slate-200 px-3 py-1.5 rounded-xl font-medium">
                    <Award className="w-4 h-4 text-blue-400" />
                    <span>Authorized Official Stamp & Seal</span>
                  </span>
                </div>
              </ScrollReveal>
            </div>

            {/* Right 5 Cols: Elevated Procurement Seal & Voucher Card */}
            <div className="lg:col-span-5">
              <ScrollScale delay={0.2}>
                <div className="bg-slate-900/90 backdrop-blur-md rounded-3xl p-6 border-2 border-amber-400/30 shadow-2xl space-y-4 relative overflow-hidden">
                  {/* Watermark badge */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />

                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-[11px] font-mono uppercase tracking-widest text-amber-300 font-bold">
                        Procurement Protocol
                      </span>
                    </div>
                    <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded font-mono text-slate-300 border border-white/10">
                      Tender Ready
                    </span>
                  </div>

                  <div className="space-y-3 text-xs text-slate-300">
                    <div className="flex items-start gap-2.5">
                      <div className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                        ✓
                      </div>
                      <p className="leading-snug">
                        <strong className="text-white">Instant A4 Printable Proposal:</strong> Formatted with official letterhead, reference code, and breakdown.
                      </p>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <div className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                        ✓
                      </div>
                      <p className="leading-snug">
                        <strong className="text-white">Auditor & Committee Approved:</strong> Valid for official institutional review, state tenders, and advance votes.
                      </p>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <div className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                        ✓
                      </div>
                      <p className="leading-snug">
                        <strong className="text-white">Direct Finance Scheduling Desk:</strong> Call <span className="text-amber-300 font-mono font-bold">{PROFILE_DATA.personal.phone}</span> for customized billing inquiries.
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
                    <span>Currency: <strong>LKR (Nett Payable)</strong></span>
                    <span className="text-emerald-400 font-semibold">Zero Hidden Surcharges</span>
                  </div>
                </div>
              </ScrollScale>
            </div>

          </div>
        </div>
      </section>

      {/* CALCULATOR & PROPOSAL VIEWER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <ScrollScale>
          <QuotationCalculator />
        </ScrollScale>
      </section>

      {/* PROCUREMENT & INVOICING NOTES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <ScrollReveal direction="up">
          <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm space-y-6">
            <div className="max-w-2xl space-y-2">
              <h3 className="font-serif font-bold text-slate-900 text-xl">
                Procurement & Billing Guidelines for Institutional Clients
              </h3>
              <p className="text-xs text-slate-500">
                Information for School Principals, Treasurers, HR Directors, and Government Finance Officers:
              </p>
            </div>

            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-700">
              <StaggerItem>
                <div className="space-y-1.5 p-4 rounded-xl bg-slate-50 border border-slate-200 h-full">
                  <span className="font-bold text-slate-900 block">Formal Invoices & Bank Transfers</span>
                  <p className="text-slate-600">
                    Official stamped vouchers, formal tax invoices, and bank transfer credentials will be issued upon proposal acceptance.
                  </p>
                </div>
              </StaggerItem>

              <StaggerItem>
                <div className="space-y-1.5 p-4 rounded-xl bg-slate-50 border border-slate-200 h-full">
                  <span className="font-bold text-slate-900 block">Ministry & Public Sector Compliance</span>
                  <p className="text-slate-600">
                    Full compliance with public finance regulations and Ministry of Education circular guidelines for in-service educational training.
                  </p>
                </div>
              </StaggerItem>

              <StaggerItem>
                <div className="space-y-1.5 p-4 rounded-xl bg-slate-50 border border-slate-200 h-full">
                  <span className="font-bold text-slate-900 block">School & Non-Profit Concessions</span>
                  <p className="text-slate-600">
                    Special consideration and subsidized structures are extended to rural schools and disadvantaged student bodies upon formal written appeal.
                  </p>
                </div>
              </StaggerItem>
            </StaggerContainer>

            <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between text-xs text-slate-600 gap-4">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-600" />
                <span>Direct Finance & Scheduling Desk: <strong>{PROFILE_DATA.personal.phone}</strong></span>
              </div>
              <span>Email: <strong>{PROFILE_DATA.personal.email}</strong></span>
            </div>
          </div>
        </ScrollReveal>
      </section>

    </div>
  );
}
