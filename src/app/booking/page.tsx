'use client';

import React from 'react';
import BookingCalendar from '@/components/BookingCalendar';
import { 
  Calendar as CalendarIcon, 
  MapPin, 
  Phone, 
  Mail, 
  ShieldCheck, 
  Clock, 
  HelpCircle, 
  MessageSquare,
  Sparkles
} from 'lucide-react';
import { PROFILE_DATA } from '@/data/profileData';
import { ScrollReveal, StaggerContainer, StaggerItem, ScrollScale } from '@/components/ScrollAnimations';

export default function BookingPage() {
  return (
    <div className="space-y-12 sm:space-y-16 pb-20 overflow-hidden">
      
      {/* PAGE HEADER: Interactive Appointment Studio & Clinical Sanctuary (Compact Edition) */}
      <section className="relative bg-gradient-to-br from-[#060E1A] via-[#0A182B] to-[#0E233E] text-white py-8 sm:py-12 border-b border-white/10 overflow-hidden">
        {/* Ambient atmospheric glows */}
        <div className="absolute top-0 right-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-40" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left 8 Cols: Live Booking Narrative */}
            <div className="lg:col-span-8 space-y-3.5">
              <ScrollReveal direction="up">
                <div className="inline-flex items-center gap-2 bg-emerald-400/10 text-emerald-300 border border-emerald-400/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider font-mono">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Live Booking Active &bull; Kandy Clinic & Zoom Video</span>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.08}>
                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-black tracking-tight leading-tight text-white">
                  Schedule Your Consultation or <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 bg-clip-text text-transparent">Training Program</span>
                </h1>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.16}>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-2xl">
                  Reserve private 1-on-1 counseling at the peaceful Kandy Clinic, lock outstation dates for corporate executive workshops, or schedule accredited school prefect leadership camps.
                </p>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.22}>
                <div className="flex flex-wrap items-center gap-2 pt-0.5 text-xs text-slate-300">
                  <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-2.5 py-1 rounded-lg text-[11px]">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>100% Confidential Clinical Setting</span>
                  </span>
                  <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-2.5 py-1 rounded-lg text-[11px]">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span>Real-Time Calendar Slots</span>
                  </span>
                  <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-2.5 py-1 rounded-lg text-[11px]">
                    <MapPin className="w-3.5 h-3.5 text-blue-400" />
                    <span>Dharmapala Mw, Kandy</span>
                  </span>
                </div>
              </ScrollReveal>
            </div>

            {/* Right 4 Cols: Compact Clinic Sanctuary Card */}
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <ScrollScale delay={0.15}>
                <div className="relative rounded-2xl overflow-hidden border border-amber-400/30 shadow-xl bg-slate-900 w-full max-w-xs h-44 sm:h-48 group">
                  <img 
                    src="/images/action-counseling.jpg" 
                    alt="Private Consultation Sanctuary"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/images/lakshman-portrait.jpg';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 bg-slate-950/85 backdrop-blur-xs rounded-xl p-2 border border-white/10 text-white space-y-0.5">
                    <p className="font-serif font-bold text-xs text-amber-300 leading-tight">
                      Private Counseling Suite
                    </p>
                    <p className="text-[10px] text-slate-300 leading-tight">
                      No: 64, Dharmapala Mw, Kandy &bull; Strict Discretion
                    </p>
                  </div>
                </div>
              </ScrollScale>
            </div>

          </div>
        </div>
      </section>

      {/* MAIN CALENDAR CONTAINER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <ScrollScale>
          <BookingCalendar />
        </ScrollScale>
      </section>

      {/* INSTRUCTIONS & CONSULTATION ETIQUETTE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <StaggerItem>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3 h-full">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-900 flex items-center justify-center font-bold">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-slate-900 text-base">
                Consultation Clinic Location
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Private counseling sessions take place in a peaceful, strictly confidential clinical setting in Kandy:
              </p>
              <p className="text-xs font-semibold text-slate-800 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                No: 64, Anagarika Dharmapala Mawatha, Kandy, Sri Lanka
              </p>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3 h-full">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-slate-900 text-base">
                Confidentiality Guarantee
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Every therapeutic discussion, adolescent intervention, and family mediation adheres strictly to the national code of ethics of the Sri Lanka Institute of Professional Counselors (SLIPC).
              </p>
              <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-1 rounded inline-block">
                100% Protected Client Privacy
              </span>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3 h-full">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-900 flex items-center justify-center font-bold">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-bold text-slate-900 text-base">
                School & Corporate Booking Notice
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Due to heavy academic and public training schedules, educational institutions and corporate clients are encouraged to book 2–4 weeks in advance to guarantee their preferred dates.
              </p>
              <a
                href="https://wa.me/94718401434"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-emerald-600 hover:underline flex items-center gap-1"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Priority WhatsApp Inquiries</span>
              </a>
            </div>
          </StaggerItem>

        </StaggerContainer>
      </section>

    </div>
  );
}
