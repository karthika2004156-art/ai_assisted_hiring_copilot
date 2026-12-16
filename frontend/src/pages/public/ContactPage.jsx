import { useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { useToast } from '../../hooks/useToast';

const ContactPage = () => {
  const { showToast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast('Thank you! Your inquiry has been recorded for Surge Global Talent Team.');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="card bg-[#102B46] p-8 text-white">
          <h1 className="text-2xl font-extrabold">Contact Talent Acquisition</h1>
          <p className="mt-2 text-sm text-slate-300">
            Have questions about open roles, accessibility accommodations, or recruitment status? Reach out to our team.
          </p>
          <div className="mt-8 space-y-4 text-sm">
            <div className="flex items-center gap-3"><Mail className="h-4 w-4 text-[#16A078]" /> careers@surgeglobal.demo</div>
            <div className="flex items-center gap-3"><Phone className="h-4 w-4 text-[#16A078]" /> +94 11 234 5678</div>
            <div className="flex items-center gap-3"><MapPin className="h-4 w-4 text-[#16A078]" /> Colombo, Sri Lanka & Global Remote</div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="card space-y-4 p-8">
          <h2 className="text-lg font-bold text-[#102B46]">Send a Message</h2>
          <div>
            <label className="mb-1 block text-sm font-semibold text-[#102B46]">Your Name</label>
            <input
              required
              className="input-field"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-semibold text-[#102B46]">Email</label>
            <input
              type="email"
              required
              className="input-field"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-semibold text-[#102B46]">Message</label>
            <textarea
              rows={4}
              required
              className="input-field"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
          </div>
          <button type="submit" className="btn-primary w-full">
            <Send className="h-4 w-4" /> Send Inquiry
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactPage;
