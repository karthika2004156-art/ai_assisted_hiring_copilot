import { Link } from 'react-router-dom';
import { Award, Globe2, Shield, Sparkles } from 'lucide-react';
import Tilt3DCard from '../../components/common/Tilt3DCard';
import RevealOnScroll from '../../components/common/RevealOnScroll';

const AboutPage = () => (
  <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
    <RevealOnScroll>
      <div className="card p-8 sm:p-10">
        <span className="inline-block rounded-full border border-[#FF5A00]/35 bg-[#FF5A00]/15 px-3.5 py-1 text-xs font-semibold text-[#FFB347]">
          About Surge Global
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-white">
          Engineering Talent With <span className="text-gradient-orange">Responsible AI</span>
        </h1>
        <p className="mt-4 text-base leading-relaxed text-neutral-300">
          Surge Global builds high-impact digital products, cloud platforms, and data systems for global enterprises. Our AI-Assisted Hiring Copilot ensures every candidate receives a fair, timely, and transparent evaluation.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {[
            { icon: Globe2, title: 'Global Delivery Teams', text: 'Collaborate across engineering, AI, product design, and consulting hubs.' },
            { icon: Shield, title: 'Ethical AI Standards', text: 'Zero automated rejections—AI assists human panels with explainable insights.' },
            { icon: Sparkles, title: 'Structured Interviews', text: 'Role-specific rubrics and competency assessments reduce interview bias.' },
            { icon: Award, title: 'Growth Culture', text: 'Continuous mentorship, technical excellence, and transparent career paths.' }
          ].map(({ icon: Icon, title, text }) => (
            <Tilt3DCard key={title} maxTilt={5}>
              <div className="card card-3d-hover h-full bg-[#242424]/80 p-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#FF5A00]/40 bg-[#181818] text-[#FF7A1A] shadow-[0_0_18px_-4px_rgba(255,90,0,0.4)]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-3 text-base font-bold text-white">{title}</h3>
                <p className="mt-1 text-sm text-neutral-400">{text}</p>
              </div>
            </Tilt3DCard>
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          <Link to="/careers" className="btn-primary">
            View Open Positions
          </Link>
        </div>
      </div>
    </RevealOnScroll>
  </div>
);

export default AboutPage;
