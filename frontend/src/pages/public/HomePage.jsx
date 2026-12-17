import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Sparkles,
  Users,
  BarChart3,
  ArrowRight,
  MapPin,
  Clock,
  Briefcase
} from 'lucide-react';
import { vacancyAPI } from '../../services/api';
import Tilt3DCard from '../../components/common/Tilt3DCard';
import RevealOnScroll from '../../components/common/RevealOnScroll';
import Hero3DOrbital from '../../components/common/Hero3DOrbital';

const HomePage = () => {
  const [featuredJobs, setFeaturedJobs] = useState([]);

  useEffect(() => {
    vacancyAPI
      .list()
      .then((res) => {
        const published = (res.data?.data || []).filter((v) => v.status === 'Published');
        setFeaturedJobs(published.slice(0, 3));
      })
      .catch(() => {});
  }, []);

  const pillars = [
    {
      icon: Sparkles,
      title: 'Explainable AI Screening',
      desc: 'Automated PDF & DOCX CV extraction with transparent skill matching—never black-box rejection.'
    },
    {
      icon: ShieldCheck,
      title: 'Bias & Prompt-Injection Defense',
      desc: 'PII anonymisation and adversarial prompt detection protect fairness and system integrity.'
    },
    {
      icon: Users,
      title: 'Human-in-the-Loop Control',
      desc: 'AI assists with scoring and question packs while HR, Interviewers, and Hiring Managers make every decision.'
    },
    {
      icon: BarChart3,
      title: 'Executive Recruitment Analytics',
      desc: 'Real-time MongoDB pipeline metrics, time-to-hire insights, and exportable CSV/PDF reports.'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#FF5A00]/20 bg-gradient-to-br from-[#161616] via-[#111111] to-[#1A0D05] text-white">
        <div className="pointer-events-none absolute -left-32 -top-24 h-96 w-96 animate-float-slow rounded-full bg-[#FF5A00]/20 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-32 right-1/4 h-96 w-96 animate-float-reverse rounded-full bg-[#FFB347]/15 blur-[130px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF5A00]/40 bg-[#242424]/90 px-4 py-1.5 text-xs font-semibold text-[#FFB347] shadow-[0_0_20px_rgba(255,90,0,0.3)] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#FF5A00]" /> Surge Global Talent Acquisition Platform
            </span>
            <h1 className="mt-6 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              Hire Faster with <span className="text-gradient-orange">Ethical, Transparent</span> AI
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg">
              Unify requisition approvals, privacy-first CV screening, structured technical interviews, and executive hiring decisions in one secure workspace.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/careers" className="btn-primary px-7 py-3.5 text-base">
                Explore Open Roles <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/login" className="btn-secondary px-7 py-3.5 text-base">
                Staff & Candidate Sign In
              </Link>
            </div>
          </div>

          <Hero3DOrbital />
        </div>
      </section>

      {/* Live Featured Vacancies */}
      {featuredJobs.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#FF7A1A]">Now Hiring</span>
                <h2 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">Featured Open Positions</h2>
              </div>
              <Link to="/careers" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FFB347] hover:text-[#FF5A00]">
                View All Roles <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </RevealOnScroll>

          <div className="grid gap-6 md:grid-cols-3">
            {featuredJobs.map((job, idx) => (
              <RevealOnScroll key={job._id} delay={idx * 90}>
                <Tilt3DCard maxTilt={5} className="h-full">
                  <div className="card card-3d-hover flex h-full flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full border border-[#FF5A00]/35 bg-[#FF5A00]/15 px-3 py-0.5 text-xs font-semibold text-[#FFB347]">
                          {job.department}
                        </span>
                        <span className="text-xs font-semibold text-[#FF7A1A]">{job.employmentType || 'Full-Time'}</span>
                      </div>
                      <h3 className="mt-3 text-lg font-bold text-white">{job.title}</h3>
                      <p className="mt-2 line-clamp-2 text-sm text-neutral-400">{job.description || job.responsibilities}</p>
                    </div>

                    <div className="mt-5 border-t border-white/10 pt-4">
                      <div className="mb-4 flex flex-wrap gap-3 text-xs text-neutral-400">
                        <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-[#FF7A1A]" /> {job.location}</span>
                        <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5 text-[#FF7A1A]" /> {job.experienceYears}+ yrs</span>
                        <span className="flex items-center gap-1"><Briefcase className="h-3.5 w-3.5 text-[#FF7A1A]" /> {job.salaryRange}</span>
                      </div>
                      <Link to={`/apply/${job._id}`} className="btn-primary w-full">
                        Apply Now <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </Tilt3DCard>
              </RevealOnScroll>
            ))}
          </div>
        </section>
      )}

      {/* Feature Pillars */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FFB347]">Platform Capabilities</span>
            <h2 className="mt-1 text-3xl font-extrabold text-white">Built for Enterprise Recruitment</h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-neutral-400">
              Every workflow from vacancy requisition and approval to interview rubrics and offer letters operates with full auditability.
            </p>
          </div>
        </RevealOnScroll>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ icon: Icon, title, desc }, idx) => (
            <RevealOnScroll key={title} delay={idx * 80}>
              <Tilt3DCard maxTilt={6} className="h-full">
                <div className="card card-3d-hover group h-full p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#FF5A00]/35 bg-[#242424] text-[#FF7A1A] shadow-[0_0_20px_-5px_rgba(255,90,0,0.45)] transition-all duration-300 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-[#FF5A00] group-hover:to-[#FF7A1A] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-400">{desc}</p>
                </div>
              </Tilt3DCard>
            </RevealOnScroll>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
