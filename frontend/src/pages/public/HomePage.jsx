import { Link } from 'react-router-dom';
import { ShieldCheck, Sparkles, Users, BarChart3, ArrowRight, CheckCircle2 } from 'lucide-react';

const HomePage = () => {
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
      {/* Hero */}
      <section className="bg-[#102B46] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/15 px-3.5 py-1 text-xs font-semibold text-blue-200">
              <Sparkles className="h-3.5 w-3.5" /> Surge Global Talent Platform
            </span>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Ethical AI-Assisted Hiring Copilot
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Streamline vacancy approvals, bias-aware CV screening, structured interviews, and executive hiring decisions in one secure enterprise platform.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/careers" className="btn-primary px-6 py-3 text-base">
                Explore Open Roles <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/login" className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-3 text-base font-semibold text-white transition hover:bg-white/20">
                Staff & Candidate Login
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-blue-300">
              Governance-First Architecture
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-slate-200">
              {[
                'Protected CV storage—never publicly exposed',
                'PII anonymisation prior to AI skill evaluation',
                'Adversarial prompt-injection detection & flagging',
                'Role-isolated dashboards across 5 enterprise personas',
                'Full audit logging & PDF/CSV compliance exports'
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#16A078]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Feature Pillars */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-[#102B46]">Built for Enterprise Recruitment</h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600">
            Every stage from FR01 Vacancy Creation to FR09 Recruitment Reporting operates with clarity, speed, and accountability.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-bold text-[#102B46]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
