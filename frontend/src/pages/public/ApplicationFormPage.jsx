// PB12 & PB13: CV upload validation and candidate application submission
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowLeft, Upload, ShieldCheck } from 'lucide-react';
import { applicationAPI, vacancyAPI } from '../../services/api';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import ErrorAlert from '../../components/common/ErrorAlert';
import LoadingSpinner from '../../components/common/LoadingSpinner';

const ApplicationFormPage = () => {
  const { vacancyId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [vacancy, setVacancy] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      candidateName: user?.name || '',
      candidateEmail: user?.email || '',
      phone: user?.phone || '',
      coverLetter: ''
    }
  });

  useEffect(() => {
    vacancyAPI
      .getById(vacancyId)
      .then((res) => setVacancy(res.data?.data))
      .catch((err) => setError(err.response?.data?.message || 'Unable to load vacancy.'))
      .finally(() => setLoading(false));
  }, [vacancyId]);

  const onSubmit = async (values) => {
    setError('');
    if (!selectedFile) {
      setError('Please upload your CV in PDF or DOCX format (max 5MB).');
      return;
    }

    const formData = new FormData();
    formData.append('vacancyId', vacancyId);
    formData.append('candidateName', values.candidateName);
    formData.append('candidateEmail', values.candidateEmail);
    formData.append('phone', values.phone || '');
    formData.append('coverLetter', values.coverLetter || '');
    formData.append('cv', selectedFile);

    setSubmitting(true);
    try {
      const res = await applicationAPI.submit(formData);
      showToast('Application submitted successfully!');
      navigate('/application-confirmation', { state: { application: res.data?.data, vacancy } });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit application.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner label="Preparing application form..." />;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Link to={`/careers/${vacancyId}`} className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#FFB347] hover:text-[#FF5A00]">
        <ArrowLeft className="h-4 w-4" /> Back to Job Details
      </Link>

      <div className="card p-8">
        <h1 className="text-2xl font-extrabold text-white">Apply for {vacancy?.title || 'Position'}</h1>
        <p className="mt-1 text-sm text-neutral-400">{vacancy?.department} • {vacancy?.location}</p>

        <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#FF5A00]/35 bg-[#FF5A00]/10 p-4 text-xs text-neutral-200">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#FF7A1A]" />
          <span>
            Your CV is securely stored and never exposed publicly. Personal identifiers are redacted during AI-assisted skill screening, and all hiring decisions are made by human reviewers.
          </span>
        </div>

        <div className="mt-5">
          <ErrorAlert message={error} />
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-neutral-200">Full Name *</label>
              <input className="input-field" {...register('candidateName', { required: 'Full name is required' })} />
              {errors.candidateName && <p className="mt-1 text-xs text-rose-400">{errors.candidateName.message}</p>}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-neutral-200">Email Address *</label>
              <input
                type="email"
                className="input-field"
                {...register('candidateEmail', { required: 'Valid email is required' })}
              />
              {errors.candidateEmail && <p className="mt-1 text-xs text-rose-400">{errors.candidateEmail.message}</p>}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-neutral-200">Phone Number</label>
            <input className="input-field" placeholder="+94 77 123 4567" {...register('phone')} />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-neutral-200">Upload CV (PDF or DOCX, max 5MB) *</label>
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#FF5A00]/40 bg-[#242424]/70 px-6 py-8 text-center transition hover:border-[#FF7A1A] hover:bg-[#242424]">
              <Upload className="h-7 w-7 text-[#FF7A1A]" />
              <span className="mt-2 text-sm font-semibold text-white">
                {selectedFile ? selectedFile.name : 'Click to select PDF or DOCX file'}
              </span>
              <span className="mt-1 text-xs text-neutral-400">Accepted formats: .pdf, .docx</span>
              <input
                type="file"
                accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                className="hidden"
                onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
              />
            </label>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-neutral-200">Cover Note (Optional)</label>
            <textarea rows={4} className="input-field" placeholder="Briefly highlight why you are a great fit..." {...register('coverLetter')} />
          </div>

          <button type="submit" disabled={submitting} className="btn-primary w-full py-3 text-base">
            {submitting ? 'Submitting & Screening CV...' : 'Submit Application'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ApplicationFormPage;
