import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Lock, Mail, Sparkles } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import { DEMO_ACCOUNTS, ROLE_DASHBOARD_MAP } from '../../utils/constants';
import ErrorAlert from '../../components/common/ErrorAlert';

const LoginPage = () => {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm();

  const onSubmit = async (values) => {
    setError('');
    setSubmitting(true);
    try {
      const loggedUser = await login(values);
      showToast(`Welcome back, ${loggedUser.name}`);
      navigate(ROLE_DASHBOARD_MAP[loggedUser.role] || '/candidate/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.error || 'Invalid email or password');
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemoAccount = (acc) => {
    setValue('email', acc.email);
    setValue('password', acc.password);
  };

  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-12 sm:px-6 lg:flex-row lg:items-start">
      <div className="card flex-1 p-8">
        <h1 className="text-2xl font-extrabold text-[#102B46]">Sign In to Surge Global</h1>
        <p className="mt-1 text-sm text-slate-600">Access your role-based hiring copilot dashboard.</p>

        <div className="mt-5">
          <ErrorAlert message={error} />
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-[#102B46]">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
              <input
                type="email"
                className="input-field pl-10"
                placeholder="name@surgeglobal.demo"
                {...register('email', { required: 'Email is required' })}
              />
            </div>
            {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email.message}</p>}
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="text-sm font-semibold text-[#102B46]">Password</label>
              <Link to="/forgot-password" className="text-xs font-semibold text-[#2563EB] hover:underline">
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
              <input
                type="password"
                className="input-field pl-10"
                placeholder="••••••••"
                {...register('password', { required: 'Password is required' })}
              />
            </div>
            {errors.password && <p className="mt-1 text-xs text-rose-600">{errors.password.message}</p>}
          </div>

          <button type="submit" disabled={submitting} className="btn-primary w-full py-2.5">
            {submitting ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          New candidate?{' '}
          <Link to="/register" className="font-semibold text-[#2563EB] hover:underline">
            Create Candidate Account
          </Link>
        </p>
      </div>

      {/* Demo Role Quick Fill */}
      <div className="card w-full bg-[#102B46] p-6 text-white lg:w-80">
        <div className="flex items-center gap-2 text-sm font-bold text-blue-200">
          <Sparkles className="h-4 w-4" /> Seeded Role Accounts
        </div>
        <p className="mt-2 text-xs text-slate-300">
          Click any role below to populate credentials for testing all five dashboards:
        </p>
        <div className="mt-4 space-y-2">
          {DEMO_ACCOUNTS.map((acc) => (
            <button
              key={acc.role}
              type="button"
              onClick={() => fillDemoAccount(acc)}
              className="w-full rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-left text-xs transition hover:bg-white/15"
            >
              <span className="block font-bold text-white">{acc.role}</span>
              <span className="block text-slate-300">{acc.email}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
