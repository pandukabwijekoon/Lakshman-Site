'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Building2, 
  GraduationCap, 
  ShieldCheck, 
  HeartHandshake, 
  Calendar, 
  Users, 
  MapPin, 
  ArrowRight,
  Sparkles,
  Award,
  Briefcase,
  Layers,
  CheckCircle2,
  TrendingUp,
  Zap,
  Compass,
  X,
  Maximize2,
  Eye
} from 'lucide-react';
import { PROFILE_DATA } from '@/data/profileData';
import { ScrollReveal, StaggerContainer, StaggerItem, ScrollScale } from '@/components/ScrollAnimations';

interface GalleryEvent {
  id: string;
  title: string;
  category: 'corporate' | 'schools' | 'government' | 'humanitarian';
  organization: string;
  year?: string;
  location: string;
  participants: string;
  description: string;
  tag: string;
  impactChip: string;
  image: string;
  aspect: string;
}

const SECTOR_CONFIG: Record<string, {
  name: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  accentBar: string;
  icon: any;
  cardBorderHover: string;
  metricBadge: string;
  quoteTarget: string;
  iconBg: string;
  iconColor: string;
}> = {
  corporate: {
    name: 'Corporate & Industrial',
    badgeBg: 'bg-blue-50',
    badgeText: 'text-blue-900',
    badgeBorder: 'border-blue-200',
    accentBar: 'bg-gradient-to-r from-blue-700 via-indigo-600 to-blue-500',
    icon: Briefcase,
    cardBorderHover: 'hover:border-blue-300 hover:shadow-blue-900/10',
    metricBadge: 'bg-blue-50 text-blue-900 border-blue-200/80',
    quoteTarget: 'corporate-training',
    iconBg: 'bg-blue-500/10',
    iconColor: 'text-blue-700'
  },
  schools: {
    name: 'Premier National Schools',
    badgeBg: 'bg-emerald-50',
    badgeText: 'text-emerald-900',
    badgeBorder: 'border-emerald-200',
    accentBar: 'bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-500',
    icon: GraduationCap,
    cardBorderHover: 'hover:border-emerald-300 hover:shadow-emerald-900/10',
    metricBadge: 'bg-emerald-50 text-emerald-900 border-emerald-200/80',
    quoteTarget: 'student-leadership',
    iconBg: 'bg-emerald-500/10',
    iconColor: 'text-emerald-700'
  },
  government: {
    name: 'Public Sector & Ministries',
    badgeBg: 'bg-amber-50',
    badgeText: 'text-amber-950',
    badgeBorder: 'border-amber-200',
    accentBar: 'bg-gradient-to-r from-slate-900 via-slate-800 to-amber-600',
    icon: Building2,
    cardBorderHover: 'hover:border-amber-300 hover:shadow-amber-900/10',
    metricBadge: 'bg-amber-50 text-amber-950 border-amber-200/80',
    quoteTarget: 'public-sector',
    iconBg: 'bg-amber-500/10',
    iconColor: 'text-amber-700'
  },
  humanitarian: {
    name: 'Humanitarian & Crisis Relief',
    badgeBg: 'bg-rose-50',
    badgeText: 'text-rose-900',
    badgeBorder: 'border-rose-200',
    accentBar: 'bg-gradient-to-r from-rose-600 via-rose-500 to-amber-500',
    icon: HeartHandshake,
    cardBorderHover: 'hover:border-rose-300 hover:shadow-rose-900/10',
    metricBadge: 'bg-rose-50 text-rose-900 border-rose-200/80',
    quoteTarget: 'clinical-counseling',
    iconBg: 'bg-rose-500/10',
    iconColor: 'text-rose-700'
  }
};

export default function GalleryPage() {
  const [filter, setFilter] = useState<string>('all');
  const [selectedEvent, setSelectedEvent] = useState<GalleryEvent | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedEvent(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const galleryEvents: GalleryEvent[] = [
    {
      id: 'mas-athena-leadership',
      title: 'MAS Athena Executive & Team Synergy Bootcamp',
      category: 'corporate',
      organization: 'MAS Holdings — MAS Athena',
      location: 'Thulhiriya & Western Province',
      participants: '350+ Leaders',
      description: 'High-impact emotional intelligence, workplace motivation, and supervisory soft skills program conducted for MAS Athena manufacturing and management teams.',
      tag: 'Corporate Excellence',
      impactChip: 'MAS Athena Official Program',
      image: '/images/Lakshman/WhatsApp Image 2026-12-06 at 13.35.31 (2).jpeg',
      aspect: 'aspect-[4/3]'
    },
    {
      id: 'executive-soft-skills-keynote',
      title: 'Executive Soft Skills & Behavioral Mastery',
      category: 'corporate',
      organization: 'MAS Holdings & Corporate Partners',
      location: 'Corporate Training Auditorium',
      participants: 'Managers & Team Leaders',
      description: 'Interactive auditorium coaching focused on decisive leadership, interpersonal communication, and high-trust workplace culture.',
      tag: 'Leadership Coaching',
      impactChip: 'High-Impact Corporate Keynote',
      image: '/images/Lakshman/WhatsApp Image 2026-12-06 at 13.35.26.jpeg',
      aspect: 'aspect-[4/3]'
    },
    {
      id: 'outdoor-team-synergy',
      title: 'Outdoor Team Synergy & Collaborative Strategy',
      category: 'corporate',
      organization: 'Corporate Leadership Retreat',
      location: 'Outdoor Training Grounds',
      participants: 'Cross-Functional Teams',
      description: 'Hands-on experiential team-building challenges designed to break silos, sharpen coordination under pressure, and strengthen collective trust.',
      tag: 'Experiential Training',
      impactChip: 'Action-Based Team Cohesion',
      image: '/images/Lakshman/WhatsApp Image 2026-12-06 at 13.35.13.jpeg',
      aspect: 'aspect-[4/3]'
    },
    {
      id: 'public-sector-auditorium',
      title: 'Executive Staff Soft Skills & Performance Seminar',
      category: 'government',
      organization: 'National Audit Dept & Public Sector Institutions',
      year: '2025',
      location: 'Colombo & Regional Auditoriums',
      participants: 'Officers & Executives',
      description: 'Strengthening behavioral communication, professional ethics, and organizational stress management across public administration teams.',
      tag: 'Public Administration',
      impactChip: 'State Governance & Ethics',
      image: '/images/Lakshman/WhatsApp Image 2026-12-06 at 13.35.24.jpeg',
      aspect: 'aspect-[4/3]'
    },
    {
      id: 'outdoor-leadership-circle',
      title: 'Outdoor Leadership & Character Development Circle',
      category: 'schools',
      organization: 'Premier National Schools & Youth Leaders',
      location: 'Kandy & Islandwide Camps',
      participants: 'Student Prefects & Youth',
      description: 'Reflective outdoor mentoring circle cultivating self-discipline, values-based leadership, and emotional maturity among emerging leaders.',
      tag: 'Youth Leadership',
      impactChip: 'Values-Based Mentoring',
      image: '/images/Lakshman/WhatsApp Image 2026-12-06 at 13.35.14.jpeg',
      aspect: 'aspect-[4/3]'
    },
    {
      id: 'keynote-advisory-briefing',
      title: 'Keynote Address & Psychosocial Advisory Briefing',
      category: 'government',
      organization: 'Ministry of Education (MOE) & National Forums',
      location: 'National Training Centers',
      participants: 'Principals, Advisors & Officers',
      description: 'Structured policy and psychosocial intervention briefing grounded in 28+ years of clinical and educational advisory leadership.',
      tag: 'National Advisory',
      impactChip: 'MOE In-Service Advisory',
      image: '/images/Lakshman/WhatsApp Image 2026-12-06 at 13.35.27.jpeg',
      aspect: 'aspect-[3/4]'
    },
    {
      id: 'empathy-counseling-circle',
      title: 'Emotional Intelligence & Peer Empathy Workshop',
      category: 'humanitarian',
      organization: 'Psychosocial Wellness & Support Initiative',
      location: 'Regional Training Hall',
      participants: '150+ Participants',
      description: 'Guided emotional connection and active listening exercises promoting psychological safety, empathy, and mutual support.',
      tag: 'Psychosocial Care',
      impactChip: 'Deep Empathy & Trust Building',
      image: '/images/Lakshman/WhatsApp Image 2026-12-06 at 13.35.16.jpeg',
      aspect: 'aspect-[4/3]'
    },
    {
      id: 'change-management-seminar',
      title: 'Mindset Transformation & Change Management Seminar',
      category: 'corporate',
      organization: 'Corporate & Institutional Staff',
      location: 'Main Conference Auditorium',
      participants: '200+ Staff Members',
      description: 'Full-hall multimedia session guiding teams through adaptive change management, positive mindset shifts, and resilient performance.',
      tag: 'Change Leadership',
      impactChip: 'Adaptive Mindset Mastery',
      image: '/images/Lakshman/WhatsApp Image 2026-12-06 at 13.35.28.jpeg',
      aspect: 'aspect-[4/3]'
    },
    {
      id: 'team-synchronization-challenge',
      title: 'Team Synchronization & Collective Balance Drill',
      category: 'schools',
      organization: 'Prefects Guild & Youth Empowerment Camp',
      location: 'Outdoor Activity Arena',
      participants: 'Student & Youth Teams',
      description: 'Coordinated group movement challenge demonstrating interdependence, mutual accountability, and synchronized decision-making.',
      tag: 'Team Discipline',
      impactChip: 'Synchronized Group Execution',
      image: '/images/Lakshman/WhatsApp Image 2026-12-06 at 13.35.18.jpeg',
      aspect: 'aspect-[4/3]'
    },
    {
      id: 'group-counseling-huddle',
      title: 'Group Trust & Stress Relief Counseling Session',
      category: 'humanitarian',
      organization: 'Workplace & Community Mental Wellness',
      location: 'Training Hall',
      participants: '180+ Participants',
      description: 'Experiential group therapy and stress-decompression huddle helping teams release tension and rebuild interpersonal harmony.',
      tag: 'Mental Wellness',
      impactChip: 'Stress Relief & Group Support',
      image: '/images/Lakshman/WhatsApp Image 2026-12-06 at 13.35.20.jpeg',
      aspect: 'aspect-[4/3]'
    },
    {
      id: 'outdoor-institutional-briefing',
      title: 'Institutional Field Orientation & Team Alignment',
      category: 'government',
      organization: 'Public & Corporate Sector Inductions',
      location: 'Training Campus Grounds',
      participants: 'Newly Inducted Officers',
      description: 'Structured outdoor orientation aligning newly inducted professionals with institutional discipline, teamwork, and service excellence.',
      tag: 'Staff Induction',
      impactChip: 'Structured Field Orientation',
      image: '/images/Lakshman/WhatsApp Image 2026-12-06 at 13.35.19.jpeg',
      aspect: 'aspect-[4/3]'
    },
    {
      id: 'circle-unity-exercise',
      title: 'Interactive Group Cohesion & Unity Exercise',
      category: 'corporate',
      organization: 'Corporate Soft Skills Bootcamp',
      location: 'Indoor Activity Hall',
      participants: 'Departmental Teams',
      description: 'High-energy circle exercise fostering unity, communication clarity, and collective problem-solving across organizational levels.',
      tag: 'Team Cohesion',
      impactChip: 'Cross-Team Unity & Synergy',
      image: '/images/Lakshman/WhatsApp Image 2026-12-06 at 13.35.30 (1).jpeg',
      aspect: 'aspect-[4/3]'
    },
    {
      id: 'outdoor-reflection-gathering',
      title: 'Outdoor Debriefing & Reflective Dialogue',
      category: 'schools',
      organization: 'Youth & Community Leadership Camp',
      location: 'Open-Air Campus',
      participants: '120+ Participants',
      description: 'Post-activity reflective gathering where participants articulate key leadership takeaways, personal insights, and behavioral commitments.',
      tag: 'Reflective Learning',
      impactChip: 'Peer-to-Peer Insights',
      image: '/images/Lakshman/WhatsApp Image 2026-12-06 at 13.35.10.jpeg',
      aspect: 'aspect-[4/3]'
    },
    {
      id: 'experiential-problem-solving',
      title: 'Experiential Problem-Solving & Team Dynamics',
      category: 'corporate',
      organization: 'Manufacturing & Operations Leadership',
      location: 'Indoor Training Center',
      participants: 'Operational Teams',
      description: 'Collaborative floor simulations testing rapid communication, creative troubleshooting, and supportive leadership under time constraints.',
      tag: 'Problem Solving',
      impactChip: 'Agile Team Simulations',
      image: '/images/Lakshman/WhatsApp Image 2026-12-06 at 13.35.21.jpeg',
      aspect: 'aspect-[4/3]'
    },
    {
      id: 'field-leadership-drill',
      title: 'Collaborative Strategy & Field Leadership Drill',
      category: 'schools',
      organization: 'Leadership & Resilience Camp',
      location: 'Outdoor Training Courtyard',
      participants: 'Team Captains & Leaders',
      description: 'Strategic grid-navigation exercise building trust, clear verbal guidance, and resilient team leadership in dynamic environments.',
      tag: 'Strategic Drill',
      impactChip: 'Applied Field Leadership',
      image: '/images/Lakshman/WhatsApp Image 2026-12-06 at 13.35.23.jpeg',
      aspect: 'aspect-[4/3]'
    },
    {
      id: 'pre-service-team-formation',
      title: 'Pre-Service Orientation & Outdoor Team Formation',
      category: 'government',
      organization: 'Graduate & Public Service Induction',
      location: 'Regional Training Center',
      participants: 'Young Professionals',
      description: 'Dynamic outdoor formation exercises preparing newly recruited staff for disciplined public service and collaborative teamwork.',
      tag: 'Orientation',
      impactChip: 'Public Service Readiness',
      image: '/images/Lakshman/WhatsApp Image 2026-12-06 at 13.35.29.jpeg',
      aspect: 'aspect-[4/3]'
    },
    {
      id: 'action-based-field-coaching',
      title: 'Action-Based Coaching & Live Field Demonstration',
      category: 'corporate',
      organization: 'Executive & Supervisory Development',
      location: 'Outdoor Training Arena',
      participants: 'Supervisors & Team Leads',
      description: 'Direct on-ground facilitation demonstrating structured task delegation, observation, and motivational coaching techniques.',
      tag: 'Live Facilitation',
      impactChip: 'Hands-On Executive Coaching',
      image: '/images/Lakshman/WhatsApp Image 2026-12-06 at 13.35.30 (2).jpeg',
      aspect: 'aspect-[4/3]'
    },
    {
      id: 'workplace-wellness-energizer',
      title: 'Workplace Wellness & Active Stress Release',
      category: 'humanitarian',
      organization: 'Employee Wellbeing & Resilience Program',
      location: 'Training Hall',
      participants: 'Staff & Facilitators',
      description: 'Energizing psycho-physical movement and mindfulness exercises crafted to reduce occupational burnout and boost morale.',
      tag: 'Wellbeing',
      impactChip: 'Burnout Prevention & Energy',
      image: '/images/Lakshman/WhatsApp Image 2026-12-06 at 13.35.30.jpeg',
      aspect: 'aspect-[4/3]'
    },
    {
      id: 'motivational-breakthrough',
      title: 'Motivational Breakthrough & Collective Commitment',
      category: 'corporate',
      organization: 'National Soft Skills & Motivation Summit',
      location: 'Main Training Hall',
      participants: '200+ Participants',
      description: 'High-momentum closing session uniting the entire hall in shared purpose, self-belief, and renewed commitment to excellence.',
      tag: 'Motivation',
      impactChip: 'Peak Team Engagement',
      image: '/images/Lakshman/WhatsApp Image 2026-12-06 at 13.35.31 (1).jpeg',
      aspect: 'aspect-[4/3]'
    },
    {
      id: 'psychosocial-circle-debrief',
      title: 'Circle Dialogue & Psychosocial Debriefing',
      category: 'humanitarian',
      organization: 'Counseling & Group Facilitation Program',
      location: 'Regional Workshop Center',
      participants: 'Peer Groups & Counselors',
      description: 'Intimate small-group dialogue fostering openness, emotional articulation, and structured psychological debriefing.',
      tag: 'Group Counseling',
      impactChip: 'Safe Dialogue & Healing',
      image: '/images/Lakshman/WhatsApp Image 2026-12-06 at 13.35.31.jpeg',
      aspect: 'aspect-[4/3]'
    },
    {
      id: 'mas-athena-partnership',
      title: 'MAS Athena Official Training Partnership',
      category: 'corporate',
      organization: 'MAS Holdings — MAS Athena',
      location: 'Thulhiriya, Sri Lanka',
      participants: 'Corporate Leadership & HR',
      description: 'Long-standing corporate training collaboration with MAS Athena delivering transformative soft skills and leadership development.',
      tag: 'Corporate Partner',
      impactChip: 'Trusted Industry Partner',
      image: '/images/Lakshman/WhatsApp Image 2026-12-06 at 13.35.32.jpeg',
      aspect: 'aspect-[4/3]'
    }
  ];

  const filteredEvents = filter === 'all'
    ? galleryEvents
    : galleryEvents.filter(e => e.category === filter);

  return (
    <div className="space-y-16 pb-20 overflow-hidden">
      
      {/* PAGE HEADER: Cinematic Documentary & National Impact Hero (Compact Edition) */}
      <section className="relative bg-gradient-to-br from-[#060D17] via-[#0A1626] to-[#0E1F35] text-white py-10 sm:py-14 border-b border-white/10 overflow-hidden">
        {/* Cinematic Backdrop Image with Deep Vignette */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/Lakshman/WhatsApp Image 2026-12-06 at 13.35.14.jpeg" 
            alt="National Leadership & Outdoor Training Session" 
            className="w-full h-full object-cover opacity-15 filter blur-[2px] scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#060D17] via-[#060D17]/90 to-[#0A1626]/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060D17] via-transparent to-[#060D17]/60" />
        </div>

        {/* Ambient atmospheric glows */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left 7 Cols: Narrative & Mission Highlights */}
            <div className="lg:col-span-7 space-y-6">
              <ScrollReveal direction="up" delay={0.1}>
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight leading-tight text-white">
                  A Legacy of National Impact Across <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 bg-clip-text text-transparent">25 Districts</span>
                </h1>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.2}>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                  Explore milestone training interventions, disaster relief missions, corporate retreats, and premier school prefects camps conducted across Sri Lanka over nearly three decades of active service.
                </p>
              </ScrollReveal>

              {/* Real World Impact Sector Pills */}
              <ScrollReveal direction="up" delay={0.3}>
                <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs">
                  <span className="flex items-center gap-1.5 bg-white/10 border border-white/15 text-slate-200 px-3 py-1.5 rounded-xl font-medium">
                    <Building2 className="w-3.5 h-3.5 text-amber-400" />
                    <span>Corporate Executive Retreats</span>
                  </span>
                  <span className="flex items-center gap-1.5 bg-white/10 border border-white/15 text-slate-200 px-3 py-1.5 rounded-xl font-medium">
                    <GraduationCap className="w-3.5 h-3.5 text-blue-400" />
                    <span>School Prefects Guilds</span>
                  </span>
                  <span className="flex items-center gap-1.5 bg-white/10 border border-white/15 text-slate-200 px-3 py-1.5 rounded-xl font-medium">
                    <Compass className="w-3.5 h-3.5 text-purple-400" />
                    <span>Public Sector & SLEAS</span>
                  </span>
                  <span className="flex items-center gap-1.5 bg-white/10 border border-white/15 text-slate-200 px-3 py-1.5 rounded-xl font-medium">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Post-Disaster GTZ Trauma Camps</span>
                  </span>
                </div>
              </ScrollReveal>
            </div>

            {/* Right 5 Cols: Floating Visual Card with Real Action Thumbnail */}
            <div className="lg:col-span-5">
              <ScrollScale delay={0.2}>
                <div className="bg-slate-900/90 backdrop-blur-md rounded-3xl p-5 border border-white/15 shadow-2xl space-y-4">
                  {/* Photo Preview Thumbnail */}
                  <div className="h-44 sm:h-52 rounded-2xl overflow-hidden relative border border-white/10">
                    <img 
                      src="/images/Lakshman/WhatsApp Image 2026-12-06 at 13.35.26.jpeg" 
                      alt="M.D. Lakshman Gunathilaka conducting executive training" 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs">
                      <span className="text-[12px] font-mono font-bold bg-amber-500 text-slate-950 px-2 py-0.5 rounded shadow">
                        Live Field Session
                      </span>
                      <span className="text-[13px] text-slate-300 font-medium">
                        Central & Western Provinces
                      </span>
                    </div>
                  </div>

                  {/* Quick Stat Highlights */}
                  <div className="grid grid-cols-2 gap-3 pt-1 text-center">
                    <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                      <p className="text-xl sm:text-2xl font-serif font-black text-amber-400">15,000+</p>
                      <p className="text-[12px] font-bold text-slate-300 uppercase tracking-wider mt-0.5">Trainees Inducted</p>
                    </div>
                    <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                      <p className="text-xl sm:text-2xl font-serif font-black text-blue-400">300+</p>
                      <p className="text-[12px] font-bold text-slate-300 uppercase tracking-wider mt-0.5">Schools & Institutes</p>
                    </div>
                  </div>
                </div>
              </ScrollScale>
            </div>

          </div>
        </div>
      </section>

      {/* IMPACT METRICS STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-8 sm:-mt-10 relative z-20">
        <ScrollReveal direction="up">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 bg-white/95 backdrop-blur-md rounded-3xl p-4 sm:p-6 border border-slate-200/90 shadow-xl shadow-slate-900/5">
            <div className="flex items-center gap-3.5 p-3 sm:p-3.5 rounded-2xl bg-amber-50/70 border border-amber-100">
              <div className="w-11 h-11 rounded-xl bg-amber-500/20 text-amber-700 flex items-center justify-center shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-serif font-black text-slate-900 leading-none">15,000+</p>
                <p className="text-[13px] font-bold text-slate-600 uppercase tracking-wider mt-1">Graduates Inducted</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 p-3 sm:p-3.5 rounded-2xl bg-blue-50/70 border border-blue-100">
              <div className="w-11 h-11 rounded-xl bg-blue-500/20 text-blue-700 flex items-center justify-center shrink-0">
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-serif font-black text-slate-900 leading-none">350+</p>
                <p className="text-[13px] font-bold text-slate-600 uppercase tracking-wider mt-1">MAS & Corporate Leaders</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 p-3 sm:p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-100">
              <div className="w-11 h-11 rounded-xl bg-emerald-500/20 text-emerald-700 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-serif font-black text-slate-900 leading-none">14+</p>
                <p className="text-[13px] font-bold text-slate-600 uppercase tracking-wider mt-1">National Interventions</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 p-3 sm:p-3.5 rounded-2xl bg-purple-50/70 border border-purple-100">
              <div className="w-11 h-11 rounded-xl bg-purple-500/20 text-purple-700 flex items-center justify-center shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-serif font-black text-slate-900 leading-none">30+ Years</p>
                <p className="text-[13px] font-bold text-slate-600 uppercase tracking-wider mt-1">Public & Military Service</p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* FILTER BUTTONS & EVENT GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        
        {/* Category Filters with Icons and dynamic counts */}
        <ScrollReveal direction="up" delay={0.1}>
          <div className="flex flex-wrap items-center gap-2.5 border-b border-slate-200 pb-5">
            {[
              { id: 'all', label: 'All Engagements', count: 14, icon: Layers },
              { id: 'corporate', label: 'Corporate & Industrial', count: 2, icon: Briefcase },
              { id: 'schools', label: 'Premier National Schools', count: 3, icon: GraduationCap },
              { id: 'government', label: 'Public Sector & Ministries', count: 4, icon: Building2 },
              { id: 'humanitarian', label: 'Humanitarian & Crisis Relief', count: 5, icon: HeartHandshake },
            ].map((btn) => {
              const IconComponent = btn.icon;
              const isActive = filter === btn.id;
              return (
                <button
                  key={btn.id}
                  onClick={() => setFilter(btn.id)}
                  className={`inline-flex items-center gap-2 text-xs font-bold px-4 py-2.5 rounded-2xl transition-all duration-200 ${
                    isActive
                      ? 'bg-blue-950 text-white shadow-md shadow-blue-950/20 scale-[1.02]'
                      : 'bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200'
                  }`}
                >
                  <IconComponent className={`w-3.5 h-3.5 ${isActive ? 'text-amber-400' : 'text-slate-400'}`} />
                  <span>{btn.label}</span>
                  <span className={`text-[12px] px-2 py-0.5 rounded-full font-mono font-bold ${
                    isActive ? 'bg-amber-400 text-slate-950' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {btn.count}
                  </span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Pinterest / Unsplash-Style Masonry Photo Wall */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5 space-y-5">
          {filteredEvents.map((evt) => {
            const theme = SECTOR_CONFIG[evt.category] || SECTOR_CONFIG.corporate;
            const SectorIcon = theme.icon;

            return (
              <div
                key={evt.id}
                onClick={() => setSelectedEvent(evt)}
                className="break-inside-avoid group relative rounded-3xl overflow-hidden border border-slate-200/90 shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer bg-slate-950 block hover:-translate-y-1"
              >
                {/* Photo Container with Organic Aspect Ratio */}
                <div className={`relative w-full ${evt.aspect} overflow-hidden`}>
                  <img
                    src={evt.image}
                    alt={evt.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />

                  {/* Gradient Overlay for Text Legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                  {/* Top Meta Badges */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none z-10">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-bold uppercase tracking-wider backdrop-blur-md shadow ${theme.badgeBg} ${theme.badgeText} border ${theme.badgeBorder}`}>
                      <SectorIcon className="w-3 h-3" />
                      <span>{evt.tag}</span>
                    </span>

                    {evt.year && (
                      <span className="font-mono text-[12px] font-bold text-white bg-slate-950/80 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/20 shadow">
                        {evt.year}
                      </span>
                    )}
                  </div>

                  {/* Center Hover Expand Icon */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10">
                    <div className="w-11 h-11 rounded-full bg-amber-500/90 backdrop-blur-md text-slate-950 flex items-center justify-center shadow-2xl transform scale-75 group-hover:scale-100 transition-transform duration-300">
                      <Maximize2 className="w-5 h-5 stroke-[2.5]" />
                    </div>
                  </div>

                  {/* Bottom Information Glass Card */}
                  <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 text-white space-y-2 pointer-events-none z-10">
                    <div className="space-y-1">
                      <p className="text-[13px] font-semibold text-amber-300 flex items-center gap-1 font-mono">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span className="truncate">{evt.organization}</span>
                      </p>
                      <h3 className="font-serif font-bold text-white text-sm sm:text-base leading-snug group-hover:text-amber-200 transition-colors line-clamp-2">
                        {evt.title}
                      </h3>
                    </div>

                    <div className="pt-2 border-t border-white/15 flex items-center justify-between text-[13px] text-slate-300">
                      <span className="flex items-center gap-1 truncate max-w-[150px]">
                        <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span className="truncate">{evt.location}</span>
                      </span>
                      <span className="flex items-center gap-1 font-medium shrink-0 text-slate-300">
                        <Users className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                        <span>{evt.participants}</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </section>

      {/* FULL-SCREEN INTERACTIVE LIGHTBOX MODAL */}
      {selectedEvent && (
        <div 
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={() => setSelectedEvent(null)}
        >
          <div 
            className="relative bg-slate-900 border border-white/20 rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl my-8 text-white animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedEvent(null)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-slate-950/80 hover:bg-slate-800 text-white border border-white/20 flex items-center justify-center transition shadow-lg cursor-pointer"
              aria-label="Close Preview"
            >
              <X className="w-5 h-5" />
            </button>

            {/* High-Res Photo Container */}
            <div className="relative w-full max-h-[440px] overflow-hidden bg-black flex items-center justify-center">
              <img
                src={selectedEvent.image}
                alt={selectedEvent.title}
                className="w-full h-full object-cover max-h-[440px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
              
              {/* Badges on image */}
              <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-center justify-between gap-2">
                <span className="bg-amber-500 text-slate-950 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider font-mono shadow">
                  {selectedEvent.tag}
                </span>
                {selectedEvent.year && (
                  <span className="bg-black/60 backdrop-blur-md border border-white/20 text-white text-xs font-mono font-bold px-3 py-1 rounded-full">
                    Conducted in {selectedEvent.year}
                  </span>
                )}
              </div>
            </div>

            {/* Detail Section */}
            <div className="p-6 sm:p-7 space-y-4">
              <div className="space-y-1.5">
                <p className="text-xs font-mono uppercase font-bold text-amber-400 tracking-wider">
                  {selectedEvent.organization}
                </p>
                <h2 className="text-xl sm:text-2xl font-serif font-black text-white leading-tight">
                  {selectedEvent.title}
                </h2>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed pt-1">
                  {selectedEvent.description}
                </p>
              </div>

              {/* Metrics & Chips */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="bg-white/5 p-3 rounded-2xl border border-white/10 flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                  <div>
                    <p className="text-[12px] uppercase font-bold text-slate-400">Location</p>
                    <p className="text-xs font-bold text-white truncate">{selectedEvent.location}</p>
                  </div>
                </div>

                <div className="bg-white/5 p-3 rounded-2xl border border-white/10 flex items-center gap-2.5">
                  <Users className="w-4 h-4 text-blue-400 shrink-0" />
                  <div>
                    <p className="text-[12px] uppercase font-bold text-slate-400">Cohort Reach</p>
                    <p className="text-xs font-bold text-white">{selectedEvent.participants}</p>
                  </div>
                </div>

                <div className="bg-white/5 p-3 rounded-2xl border border-white/10 flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
                  <div>
                    <p className="text-[12px] uppercase font-bold text-slate-400">Key Milestone</p>
                    <p className="text-xs font-bold text-emerald-300 truncate">{selectedEvent.impactChip}</p>
                  </div>
                </div>
              </div>

              {/* Action Toolbar */}
              <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-slate-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Led by M.D. Lakshman Gunathilaka</span>
                </span>

                <Link
                  href={`/quotation?event=${encodeURIComponent(selectedEvent.title)}`}
                  onClick={() => setSelectedEvent(null)}
                  className="inline-flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold px-4 py-2 rounded-xl text-xs transition shadow-lg cursor-pointer"
                >
                  <span>Request Quotation for Similar Program</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* INSTITUTIONAL TESTIMONIAL / VALUES BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <ScrollScale>
          <div className="bg-[#0B192C] text-white rounded-3xl p-8 sm:p-12 text-center space-y-6">
            <div className="max-w-2xl mx-auto space-y-3">
              <span className="text-amber-400 text-xs font-bold uppercase tracking-widest">
                Dedication to Service
              </span>
              <blockquote className="text-lg sm:text-xl font-serif italic text-slate-200">
                &ldquo;True psychological counseling and leadership training do not happen in passive lecture halls — they ignite when people are guided to confront maladaptive habits, rebuild internal resilience, and honor shared discipline.&rdquo;
              </blockquote>
              <p className="text-xs text-amber-300 font-bold uppercase tracking-wider">
                — M.D. Lakshman Gunathilaka (M.Ed)
              </p>
            </div>

            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <Link
                href="/quotation"
                className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold px-6 py-3 rounded-xl transition text-xs shadow-md transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Calculate Quote for Your School or Company
              </Link>
              <Link
                href="/contact"
                className="bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-xl border border-white/20 transition text-xs transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Contact Consultation Office
              </Link>
            </div>
          </div>
        </ScrollScale>
      </section>

    </div>
  );
}
