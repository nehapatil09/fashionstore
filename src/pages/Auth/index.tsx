import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, User, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../components/common/Toast';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';

export default function AuthPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { login, register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: { pathname: string } })?.from?.pathname || '/';

  const update = (k: string, v: string) => {
    setForm(f => ({ ...f, [k]: v }));
    setErrors(e => ({ ...e, [k]: '' }));
  };

  const validate = () => {
    const err: Record<string, string> = {};
    if (!form.email) err.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) err.email = 'Invalid email address';
    if (!form.password) err.password = 'Password is required';
    else if (form.password.length < 6) err.password = 'At least 6 characters';
    if (mode === 'register') {
      if (!form.name.trim()) err.name = 'Name is required';
      if (form.password !== form.confirmPassword) err.confirmPassword = 'Passwords do not match';
    }
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      let success: boolean;
      if (mode === 'login') {
        success = await login(form.email, form.password);
        if (success) {
          showToast('Welcome back!', 'success');
          navigate(from, { replace: true });
        } else {
          showToast('Invalid email or password', 'error');
        }
      } else {
        success = await register(form.name, form.email, form.password);
        if (success) {
          showToast('Account created! Welcome to VŌGA!', 'success');
          navigate(from, { replace: true });
        } else {
          showToast('Email already registered', 'error');
        }
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-[72px] min-h-screen bg-neutral-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="font-display font-bold text-3xl">
            VŌ<span className="text-brand-500">GA</span>
          </Link>
          <p className="text-sm font-sans text-neutral-500 mt-2">
            {mode === 'login' ? 'Sign in to your account' : 'Create your account'}
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-sm border border-neutral-100 p-8">
          {/* Toggle */}
          <div className="flex bg-neutral-100 rounded-xl p-1 mb-7">
            {(['login', 'register'] as const).map(m => (
              <button
                key={m}
                onClick={() => { setMode(m); setErrors({}); }}
                className={`flex-1 py-2 text-sm font-sans font-medium rounded-lg transition-all capitalize ${
                  mode === m ? 'bg-white text-neutral-900 shadow-sm' : 'text-neutral-500 hover:text-neutral-700'
                }`}
              >
                {m === 'login' ? 'Sign In' : 'Register'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <Input
                label="Full Name"
                type="text"
                placeholder="Priya Sharma"
                value={form.name}
                onChange={e => update('name', e.target.value)}
                error={errors.name}
                leftIcon={<User size={16} />}
              />
            )}
            <Input
              label="Email Address"
              type="email"
              placeholder="hello@example.com"
              value={form.email}
              onChange={e => update('email', e.target.value)}
              error={errors.email}
              leftIcon={<Mail size={16} />}
            />
            <Input
              label="Password"
              type={showPass ? 'text' : 'password'}
              placeholder="••••••••"
              value={form.password}
              onChange={e => update('password', e.target.value)}
              error={errors.password}
              leftIcon={<Lock size={16} />}
              rightIcon={
                <button type="button" onClick={() => setShowPass(!showPass)}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              }
            />
            {mode === 'register' && (
              <Input
                label="Confirm Password"
                type={showPass ? 'text' : 'password'}
                placeholder="••••••••"
                value={form.confirmPassword}
                onChange={e => update('confirmPassword', e.target.value)}
                error={errors.confirmPassword}
                leftIcon={<Lock size={16} />}
              />
            )}

            {mode === 'login' && (
              <div className="flex justify-end">
                <button type="button" className="text-xs font-sans text-brand-500 hover:text-brand-600">Forgot password?</button>
              </div>
            )}

            <Button type="submit" fullWidth size="lg" loading={loading} className="mt-2">
              {mode === 'login' ? 'Sign In' : 'Create Account'} <ArrowRight size={16} />
            </Button>
          </form>

          {/* Demo accounts */}
          <div className="mt-6 pt-6 border-t border-neutral-100">
            <p className="text-xs font-sans text-neutral-400 text-center mb-3">Demo accounts (any password)</p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Customer', email: 'customer@voga.com' },
                { label: 'Admin', email: 'admin@voga.com' },
              ].map(({ label, email }) => (
                <button
                  key={email}
                  onClick={() => { setForm(f => ({ ...f, email, password: 'demo1234' })); setMode('login'); }}
                  className="text-xs font-sans bg-neutral-50 hover:bg-brand-50 hover:text-brand-600 border border-neutral-200 px-3 py-2 rounded-lg transition-colors"
                >
                  {label}: {email}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="text-xs font-sans text-neutral-400 text-center mt-6">
          By continuing, you agree to VŌGA's{' '}
          <a href="#" className="text-brand-500 hover:underline">Terms</a> &{' '}
          <a href="#" className="text-brand-500 hover:underline">Privacy Policy</a>
        </p>
      </div>
    </div>
  );
}
