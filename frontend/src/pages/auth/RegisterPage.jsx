import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { User, Mail, Phone, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import ErrorAlert from '../../components/common/ErrorAlert';

const RegisterPage = () => {
  const { register: registerUser } = useAuth();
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
      await registerUser({
        name: values.name,
        email: values.email,
        password: values.password,
        phone: values.phone
      });
      showToast('Candidate account created successfully!');
      navigate('/candidate/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="perspective-3d mx-auto max-w-lg px-4 py-12">
      <div className="card p-8 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.9),0_0_40px_-12px_rgba(255,90,0,0.3)] sm:p-10">
        <span className="inline-block rounded-full border border-[#FF5A00]/40 bg-[#FF5A00]/15 px-3 py-1 text-xs font-semibold text-[#FFB347]">
          Candidate Portal
        </span>
        <h1 className="mt-3 text-2xl font-extrabold text-white">Create Candidate Account</h1>
        <p className="mt-1 text-sm text-neutral-400">
          Register to submit applications, receive interview alerts, and track hiring progress.
        </p>

        <div className="mt-5">
          <ErrorAlert message={error} />
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-semibold text-neutral-200">Full Name *</label>
            <div className="relative">
              <User className="absolute left-3.5 top-3 h-4 w-4 text-[#FF7A1A]" />
              <input className="input-field pl-10" placeholder="Jane Doe" {...register('name', { required: 'Name is required' })} />
            </div>
            {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name.message}</p>}
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-neutral-200">Email Address *</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 h-4 w-4 text-[#FF7A1A]" />
              <input type="email" className="input-field pl-10" placeholder="jane@example.com" {...register('email', { required: 'Valid email is required' })} />
            </div>
            {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email.message}</p>}
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-neutral-200">Phone Number</label>
            <div className="relative">
              <Phone className="absolute left-3.5 top-3 h-4 w-4 text-[#FF7A1A]" />
              <input className="input-field pl-10" placeholder="+94 77 000 0000" {...register('phone')} />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-neutral-200">Password (min 6 chars) *</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 h-4 w-4 text-[#FF7A1A]" />
              <input
                type={showPassword ? 'text' : 'password'}
                className="input-field pl-10 pr-10"
                placeholder="••••••••"
                {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Minimum 6 characters' } })}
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
            {submitting ? 'Creating Account...' : 'Create Account'} <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-neutral-400">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-[#FFB347] hover:text-[#FF5A00]">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
