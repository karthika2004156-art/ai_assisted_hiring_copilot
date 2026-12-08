const PrivacyPolicyPage = () => (
  <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
    <div className="card space-y-6 p-8">
      <h1 className="text-3xl font-extrabold text-[#102B46]">Privacy & Ethical AI Policy</h1>
      <p className="text-sm leading-relaxed text-slate-600">
        Surge Global is committed to safeguarding applicant privacy and enforcing transparent, human-controlled recruitment practices.
      </p>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#102B46]">1. CV Document Security</h2>
        <p className="text-sm text-slate-600">
          Uploaded PDF and DOCX resumes are stored outside public static web directories and are accessible only through authenticated, role-verified API endpoints with audit logging.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#102B46]">2. PII Anonymisation & Fairness</h2>
        <p className="text-sm text-slate-600">
          Before AI-assisted skill matching runs, personal identifiers (names, email addresses, phone numbers, social profile URLs, and protected demographic terms) are redacted. Protected characteristics are never used to score candidates.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-bold text-[#102B46]">3. Human-in-the-Loop Decisions</h2>
        <p className="text-sm text-slate-600">
          Our AI Copilot provides advisory skill explanations and interview question packs only. It never automatically shortlists, rejects, or selects candidates—every hiring decision remains strictly under human control.
        </p>
      </section>
    </div>
  </div>
);

export default PrivacyPolicyPage;
