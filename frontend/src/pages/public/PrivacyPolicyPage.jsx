import RevealOnScroll from '../../components/common/RevealOnScroll';

const PrivacyPolicyPage = () => (
  <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
    <RevealOnScroll>
      <div className="card space-y-6 p-8 sm:p-10">
        <span className="inline-block rounded-full border border-[#FF5A00]/35 bg-[#FF5A00]/15 px-3 py-1 text-xs font-semibold text-[#FFB347]">
          Trust & Governance
        </span>
        <h1 className="text-3xl font-extrabold text-white">Privacy & Ethical AI Policy</h1>
        <p className="text-sm leading-relaxed text-neutral-300">
          Surge Global is committed to safeguarding applicant privacy and enforcing transparent, human-controlled recruitment practices.
        </p>

        <section className="space-y-2 rounded-2xl border border-white/10 bg-[#242424]/70 p-5">
          <h2 className="text-lg font-bold text-[#FFB347]">1. CV Document Security</h2>
          <p className="text-sm text-neutral-300">
            Uploaded PDF and DOCX resumes are stored outside public static web directories and are accessible only through authenticated, role-verified API endpoints with audit logging.
          </p>
        </section>

        <section className="space-y-2 rounded-2xl border border-white/10 bg-[#242424]/70 p-5">
          <h2 className="text-lg font-bold text-[#FFB347]">2. PII Anonymisation & Fairness</h2>
          <p className="text-sm text-neutral-300">
            Before AI-assisted skill matching runs, personal identifiers (names, email addresses, phone numbers, social profile URLs, and protected demographic terms) are redacted. Protected characteristics are never used to score candidates.
          </p>
        </section>

        <section className="space-y-2 rounded-2xl border border-white/10 bg-[#242424]/70 p-5">
          <h2 className="text-lg font-bold text-[#FFB347]">3. Human-in-the-Loop Decisions</h2>
          <p className="text-sm text-neutral-300">
            Our AI Copilot provides advisory skill explanations and interview question packs only. It never automatically shortlists, rejects, or selects candidates—every hiring decision remains strictly under human control.
          </p>
        </section>
      </div>
    </RevealOnScroll>
  </div>
);

export default PrivacyPolicyPage;
