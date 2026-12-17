import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Lock, Mail, Eye, EyeOff, ShieldCheck, ArrowRight } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import { ROLE_DASHBOARD_MAP } from '../../utils/constants';
import ErrorAlert from '../../components/common/ErrorAlert';

const LoginPage = () => {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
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

  return (
    <div className="perspective-3d mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="card grid overflow-hidden shadow-[0_25px_70px_-15px_rgba(0,0,0,0.9),0_0_40px_-12px_rgba(255,90,0,0.3)] lg:grid-cols-5">
        <div className="relative flex flex-col justify-between overflow-hidden border-b border-[#FF5A00]/25 bg-gradient-to-br from-[#1C120C] via-[#171717] to-[#111111] p-8 text-white lg:col-span-2 lg:border-b-0 lg:border-r">
          <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 animate-float-slow rounded-full bg-[#FF5A00]/25 blur-3xl" />
          <div className="relative">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF5A00]/40 bg-[#FF5A00]/15 px-3 py-1 text-xs font-semibold text-[#FFB347]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#FF5A00]" /> Unified Access Portal
            </span>
            <h2 className="mt-4 text-2xl font-extrabold leading-tight text-white">
              Surge Global <span className="text-gradient-orange">Hiring Copilot</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300">
              Sign in with your Candidate or internal Surge Global staff credentials. Your workspace automatically adapts to your assigned role.
            </p>
          </div>

          <div className="relative mt-8 space-y-2 rounded-xl border border-[#FF5A00]/25 bg-[#242424]/80 p-4 text-xs text-neutral-300 backdrop-blur-md">
            <p className="font-semibold text-[#FFB347]">Need an internal staff account?</p>
            <p>
              Internal staff accounts (HR, Interviewer, Hiring Manager, Management) are provisioned securely by your System Administrator or Management team.
            </p>
          </div>
        </div>

        <div className="p-8 sm:p-10 lg:col-span-3">
          <h1 className="text-2xl font-extrabold text-white">Sign In</h1>
          <p className="mt-1 text-sm text-neutral-400">Enter your email and password to continue.</p>

          <div className="mt-5">
            <ErrorAlert message={error} />
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-neutral-200">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3 h-4 w-4 text-[#FF7A1A]" />
                <input
                  type="email"
                  autoComplete="email"
                  className="input-field pl-10"
                  placeholder="you@company.com"
                  {...register('email', { required: 'Email is required' })}
                />
              </div>
              {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email.message}</p>}
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-sm font-semibold text-neutral-200">Password</label>
                <Link to="/forgot-password" className="text-xs font-semibold text-[#FFB347] hover:text-[#FF5A00]">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 h-4 w-4 text-[#FF7A1A]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  className="input-field pl-10 pr-10"
                  placeholder="••••••••"
                  {...register('password', { required: 'Password is required' })}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-neutral-400 hover:text-[#FFB347]"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-xs text-rose-400">{errors.password.message}</p>}
            </div>

            <button type="submit" disabled={submitting} className="btn-primary w-full py-3">
              {submitting ? 'Signing In...' : 'Sign In'} <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-neutral-400">
            Applying for a job?{' '}
            <Link to="/register" className="font-semibold text-[#FFB347] hover:text-[#FF5A00]">
              Create Candidate Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
