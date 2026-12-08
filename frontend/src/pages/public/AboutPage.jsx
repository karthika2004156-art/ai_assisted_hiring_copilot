import { Link } from 'react-router-dom';
import { Award, Globe2, Shield, Sparkles } from 'lucide-react';

const AboutPage = () => (
  <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
    <div className="card p-8 sm:p-10">
      <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#2563EB]">
        About Surge Global
      </span>
      <h1 className="mt-3 text-3xl font-extrabold text-[#102B46]">Engineering Talent With Responsible AI</h1>
      <p className="mt-4 text-base leading-relaxed text-slate-600">
        Surge Global builds high-impact digital products, cloud platforms, and data systems for global enterprises. Our AI-Assisted Hiring Copilot ensures every candidate receives a fair, timely, and transparent evaluation.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {[
          { icon: Globe2, title: 'Global Delivery Teams', text: 'Collaborate across engineering, AI, product design, and consulting hubs.' },
          { icon: Shield, title: 'Ethical AI Standards', text: 'Zero automated rejections—AI assists human panels with explainable insights.' },
          { icon: Sparkles, title: 'Structured Interviews', text: 'Role-specific rubrics and competency assessments reduce interview bias.' },
          { icon: Award, title: 'Growth Culture', text: 'Continuous mentorship, technical excellence, and transparent career paths.' }
        ].map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-xl border border-slate-200 bg-[#F4F6F9] p-5">
            <Icon className="h-6 w-6 text-[#2563EB]" />
            <h3 className="mt-3 text-base font-bold text-[#102B46]">{title}</h3>
            <p className="mt-1 text-sm text-slate-600">{text}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex justify-end">
        <Link to="/careers" className="btn-primary">
          View Open Positions
        </Link>
      </div>
    </div>
  </div>
);

export default AboutPage;
