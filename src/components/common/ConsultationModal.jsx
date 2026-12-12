import React, { useState, useEffect, useRef } from 'react';
import { X, User, Phone, CheckCircle2 } from 'lucide-react';

export function ConsultationModal({ isOpen, onClose, initialTopic = 'Zodiac & Birth Chart Recommendation' }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    topic: initialTopic,
    message: '',
  });
  const submitTimerRef = useRef(null);
  const closeTimerRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current) window.clearTimeout(submitTimerRef.current);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    submitTimerRef.current = window.setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      closeTimerRef.current = window.setTimeout(() => {
        setIsSuccess(false);
        onClose();
      }, 1800);
    }, 700);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
    >
      <div
        className="relative w-full max-w-md bg-white rounded-[4px] p-6 sm:p-8 border border-slate-200 shadow-2xl animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-black transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <h3 id="consultation-modal-title" className="font-serif text-2xl font-bold text-slate-900">
            Trade & Astrological Enquiries
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Get personalized astrological recommendations or wholesale partner pricing.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label htmlFor="consult-name" className="block text-xs font-semibold text-slate-700 mb-1">
              Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="consult-name"
                type="text"
                required
                placeholder="Jane Smith"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full text-xs pl-9 pr-3 py-2 rounded-[2px] border border-slate-300 focus:outline-none focus:border-black"
              />
            </div>
          </div>

          <div>
            <label htmlFor="consult-phone" className="block text-xs font-semibold text-slate-700 mb-1">
              Phone Number
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="consult-phone"
                type="tel"
                required
                placeholder="+44 7869 627344"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full text-xs pl-9 pr-3 py-2 rounded-[2px] border border-slate-300 focus:outline-none focus:border-black"
              />
            </div>
          </div>

          <div>
            <label htmlFor="consult-topic" className="block text-xs font-semibold text-slate-700 mb-1">
              Enquiry Type
            </label>
            <select
              id="consult-topic"
              value={formData.topic}
              onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
              className="w-full text-xs px-3 py-2 rounded-[2px] border border-slate-300 bg-white focus:outline-none focus:border-black"
            >
              <option>Zodiac & Birth Chart Recommendation</option>
              <option>Trade & Wholesale Bulk Orders</option>
              <option>Custom Lockets & Jewelry Setting</option>
              <option>General Support Question</option>
            </select>
          </div>

          <div>
            <label htmlFor="consult-message" className="block text-xs font-semibold text-slate-700 mb-1">
              Message / Notes
            </label>
            <textarea
              id="consult-message"
              rows={3}
              placeholder="Provide your date of birth or trade request details..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full text-xs p-3 rounded-[2px] border border-slate-300 focus:outline-none focus:border-black resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2.5 bg-black hover:bg-slate-900 text-white font-semibold text-xs uppercase tracking-wider rounded-[2px] transition-colors mt-2 disabled:opacity-60"
          >
            {isSubmitting ? 'Sending Request...' : 'Submit Enquiry'}
          </button>

          {isSuccess && (
            <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded text-center text-xs text-emerald-800 flex items-center justify-center gap-1.5 animate-fade-in">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Thank you! Our specialist will reach out shortly.</span>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default ConsultationModal;
