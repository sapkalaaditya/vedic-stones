import React, { useState, useEffect, useRef } from 'react';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  ArrowRight,
  CheckCircle,
  X,
} from 'lucide-react';
import { GoogleIcon, AppleIcon, GithubIcon } from '../common/SocialIcons';

export function LoginCard({ isModal = false, onClose = null, onNotify = null }) {
  const [activeTab, setActiveTab] = useState('signin');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const submitTimerRef = useRef(null);
  const closeTimerRef = useRef(null);

  useEffect(() => {
    if (!isModal || !onClose) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModal, onClose]);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current) window.clearTimeout(submitTimerRef.current);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    submitTimerRef.current = window.setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      onNotify?.(
        activeTab === 'signin'
          ? 'Signed in to preview account'
          : 'Preview account registered'
      );
      closeTimerRef.current = window.setTimeout(() => {
        setIsSuccess(false);
        if (onClose) onClose();
      }, 1500);
    }, 700);
  };

  const handleSocialPreview = (provider) => {
    onNotify?.(`${provider} sign-in is available in live store mode`);
  };

  const cardContent = (
    <div
      className="relative w-full max-w-md mx-auto bg-white rounded-[4px] p-6 sm:p-8 border border-slate-200 shadow-xl"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Optional Close Button if modal */}
      {isModal && onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close login modal"
          className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-black transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      )}

      {/* Header */}
      <div className="text-center mb-6">
        <h3 id="login-modal-title" className="font-serif text-2xl font-bold text-slate-900">
          {activeTab === 'signin' ? 'Customer Login' : 'Create Account'}
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          {activeTab === 'signin'
            ? 'Sign in to access your orders, saved lockets & trade tiers.'
            : 'Join Vedic Stones to track shipments and order history.'}
        </p>
      </div>

      {/* Mode Switcher Tabs */}
      <div className="flex p-0.5 bg-slate-100 rounded-[2px] mb-5" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'signin'}
          onClick={() => {
            setActiveTab('signin');
            setIsSuccess(false);
          }}
          className={`flex-1 py-1.5 text-xs font-semibold rounded-[2px] transition-colors ${
            activeTab === 'signin'
              ? 'bg-white text-black shadow-sm'
              : 'text-slate-500 hover:text-black'
          }`}
        >
          Sign In
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'signup'}
          onClick={() => {
            setActiveTab('signup');
            setIsSuccess(false);
          }}
          className={`flex-1 py-1.5 text-xs font-semibold rounded-[2px] transition-colors ${
            activeTab === 'signup'
              ? 'bg-white text-black shadow-sm'
              : 'text-slate-500 hover:text-black'
          }`}
        >
          Register
        </button>
      </div>

      {/* Social Logins */}
      <div className="grid grid-cols-3 gap-2.5 mb-5">
        <button
          type="button"
          aria-label="Continue with Google"
          onClick={() => handleSocialPreview('Google')}
          className="flex items-center justify-center py-2 px-3 rounded-[2px] border border-slate-300 hover:bg-slate-50 text-xs transition-colors"
        >
          <GoogleIcon className="w-4 h-4" />
        </button>
        <button
          type="button"
          aria-label="Continue with Apple"
          onClick={() => handleSocialPreview('Apple')}
          className="flex items-center justify-center py-2 px-3 rounded-[2px] border border-slate-300 hover:bg-slate-50 text-xs transition-colors"
        >
          <AppleIcon className="w-4 h-4 text-black" />
        </button>
        <button
          type="button"
          aria-label="Continue with GitHub"
          onClick={() => handleSocialPreview('GitHub')}
          className="flex items-center justify-center py-2 px-3 rounded-[2px] border border-slate-300 hover:bg-slate-50 text-xs transition-colors"
        >
          <GithubIcon className="w-4 h-4 text-black" />
        </button>
      </div>

      <div className="relative flex items-center justify-center mb-5">
        <div className="border-t border-slate-200 w-full" />
        <span className="bg-white px-2.5 text-[10px] uppercase tracking-wider text-slate-400 absolute">
          or
        </span>
      </div>

      {/* Auth Form */}
      <form onSubmit={handleSubmit} className="space-y-3.5">
        {activeTab === 'signup' && (
          <div>
            <label htmlFor="login-name" className="block text-xs font-semibold text-slate-700 mb-1">
              Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="login-name"
                type="text"
                name="name"
                required
                placeholder="Pooja Sharma"
                value={formData.name}
                onChange={handleChange}
                className="w-full text-xs pl-9 pr-3 py-2 rounded-[2px] border border-slate-300 focus:outline-none focus:border-black"
              />
            </div>
          </div>
        )}

        <div>
          <label htmlFor="login-email" className="block text-xs font-semibold text-slate-700 mb-1">
            Email Address
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              id="login-email"
              type="email"
              name="email"
              required
              placeholder="pooja@domain.co.uk"
              value={formData.email}
              onChange={handleChange}
              className="w-full text-xs pl-9 pr-3 py-2 rounded-[2px] border border-slate-300 focus:outline-none focus:border-black"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label htmlFor="login-password" className="block text-xs font-semibold text-slate-700">
              Password
            </label>
            {activeTab === 'signin' && (
              <button
                type="button"
                onClick={() => onNotify?.('Password reset link preview sent if registered')}
                className="text-[11px] text-slate-500 hover:text-black"
              >
                Forgot password?
              </button>
            )}
          </div>
          <div className="relative">
            <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              name="password"
              required
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              className="w-full text-xs pl-9 pr-9 py-2 rounded-[2px] border border-slate-300 focus:outline-none focus:border-black"
            />
            <button
              type="button"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-black"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-2.5 bg-black hover:bg-slate-900 text-white font-semibold text-xs uppercase tracking-wider rounded-[2px] transition-colors flex items-center justify-center gap-1.5 mt-2 disabled:opacity-60"
        >
          <span>{isLoading ? 'Processing...' : activeTab === 'signin' ? 'Sign In' : 'Register'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

        {isSuccess && (
          <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded text-center text-xs text-emerald-800 flex items-center justify-center gap-1.5 animate-fade-in">
            <CheckCircle className="w-4 h-4 text-emerald-600" />
            <span>Success! Redirecting...</span>
          </div>
        )}
      </form>
    </div>
  );

  if (isModal) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-modal-title"
      >
        <div className="w-full max-w-md animate-slide-up">{cardContent}</div>
      </div>
    );
  }

  return (
    <section id="login" className="py-12 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">{cardContent}</div>
    </section>
  );
}

export default LoginCard;
