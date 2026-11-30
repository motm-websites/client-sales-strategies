import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertCircle, Send, Loader2 } from 'lucide-react';
import { PROJECT_ID } from '../../config/site';
import { services } from '../../data/services';

const initialFields = {
  name: '',
  company: '',
  email: '',
  phone: '',
  service: '',
  message: '',
};

const initialErrors = {
  name: '',
  company: '',
  email: '',
  phone: '',
  service: '',
  message: '',
};

function validate(fields) {
  const errors = { ...initialErrors };
  let valid = true;

  if (!fields.name.trim()) {
    errors.name = 'Full name is required.';
    valid = false;
  }

  if (!fields.company.trim()) {
    errors.company = 'Company name is required.';
    valid = false;
  }

  if (!fields.email.trim()) {
    errors.email = 'Email address is required.';
    valid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
    errors.email = 'Please enter a valid email address.';
    valid = false;
  }

  if (fields.phone.trim() && !/^[+\d\s\-().]{7,20}$/.test(fields.phone.trim())) {
    errors.phone = 'Please enter a valid phone number.';
    valid = false;
  }

  if (!fields.message.trim()) {
    errors.message = 'Please tell us about your enquiry.';
    valid = false;
  }

  return { errors, valid };
}

export default function LeadForm({ prefillService = '', compact = false }) {
  const [fields, setFields] = useState({
    ...initialFields,
    service: prefillService || '',
  });
  const [errors, setErrors] = useState({ ...initialErrors });
  const [submitError, setSubmitError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitError) setSubmitError('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const { errors: validationErrors, valid } = validate(fields);
    if (!valid) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    setSubmitError('');

    try {
      const payload = {
        projectId: PROJECT_ID,
        name: fields.name.trim(),
        email: fields.email.trim(),
        company: fields.company.trim(),
        message: fields.message.trim(),
      };
      if (fields.phone.trim()) payload.phone = fields.phone.trim();
      if (fields.service) payload.message = `[Interested in: ${fields.service}]\n\n${fields.message.trim()}`;

      const res = await fetch('https://studio.forgegrowth.agency/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(`Server responded with status ${res.status}`);
      }

      setSuccess(true);
    } catch (err) {
      setSubmitError(
        'Something went wrong. Please try again or contact us directly.'
      );
    } finally {
      setLoading(false);
    }
  }

  const inputBase =
    'w-full rounded-lg border px-4 py-3 text-sm font-figtree bg-white text-gray-900 placeholder-gray-400 outline-none transition-colors duration-150 focus:ring-2 focus:ring-[#cd3e2d]/30 focus:border-[#cd3e2d]';
  const inputNormal = 'border-gray-200';
  const inputError = 'border-[#cd3e2d] bg-red-50';

  const labelBase = 'block text-xs font-medium tracking-wide uppercase text-gray-500 mb-1.5';

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center justify-center text-center py-12 px-6 rounded-2xl border border-green-100 bg-green-50"
        role="status"
        aria-live="polite"
      >
        <CheckCircle className="h-12 w-12 text-green-500 mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2" style={{ fontFamily: 'Urbanist, sans-serif' }}>
          Thank You. We Will Be in Touch.
        </h3>
        <p className="text-gray-600 max-w-sm leading-relaxed" style={{ fontFamily: 'Figtree, sans-serif' }}>
          Your enquiry has been received. Our team typically responds within one business day.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      noValidate
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="w-full"
      aria-label="Lead capture form"
    >
      <div className={`grid gap-5 ${compact ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}`}>
        {/* Full Name */}
        <div className="flex flex-col">
          <label htmlFor="lead-name" className={labelBase}>
            Full Name <span className="text-[#cd3e2d]">*</span>
          </label>
          <input
            id="lead-name"
            name="name"
            type="text"
            autoComplete="name"
            value={fields.name}
            onChange={handleChange}
            placeholder="Your full name"
            className={`${inputBase} ${errors.name ? inputError : inputNormal}`}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'err-name' : undefined}
            style={{ fontFamily: 'Figtree, sans-serif' }}
          />
          <AnimatePresence>
            {errors.name && (
              <motion.p
                id="err-name"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="mt-1.5 flex items-center gap-1 text-xs text-[#cd3e2d]"
                role="alert"
                style={{ fontFamily: 'Figtree, sans-serif' }}
              >
                <AlertCircle className="h-3.5 w-3.5 flex-shrink-0" />
                {errors.name}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Company Name */}
        <div className="flex flex-col">
          <label htmlFor="lead-company" className={labelBase}>
            Company Name <span className="text-[#cd3e2d]">*</span>
          </label>
          <input
            id="lead-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={fields.company}
            onChange={handleChange}
            placeholder="Your company"
            className={`${inputBase} ${errors.company ? inputError : inputNormal}`}
            aria-invalid={!!errors.company}
            aria-describedby={errors.company ? 'err-company' : undefined}
            style={{ fontFamily: 'Figtree, sans-serif' }}
          />
          <AnimatePresence>
            {errors.company && (
              <motion.p
                id="err-company"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="mt-1.5 flex items-center gap-1 text-xs text-[#cd3e2d]"
                role="alert"
                style={{ fontFamily: 'Figtree, sans-serif' }}
              >
                <AlertCircle className="h-3.5 w-3.5 flex-shrink-0" />
                {errors.company}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Email */}
        <div className="flex flex-col">
          <label htmlFor="lead-email" className={labelBase}>
            Email Address <span className="text-[#cd3e2d]">*</span>
          </label>
          <input
            id="lead-email"
            name="email"
            type="email"
            autoComplete="email"
            value={fields.email}
            onChange={handleChange}
            placeholder="you@company.com"
            className={`${inputBase} ${errors.email ? inputError : inputNormal}`}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'err-email' : undefined}
            style={{ fontFamily: 'Figtree, sans-serif' }}
          />
          <AnimatePresence>
            {errors.email && (
              <motion.p
                id="err-email"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="mt-1.5 flex items-center gap-1 text-xs text-[#cd3e2d]"
                role="alert"
                style={{ fontFamily: 'Figtree, sans-serif' }}
              >
                <AlertCircle className="h-3.5 w-3.5 flex-shrink-0" />
                {errors.email}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Phone */}
        <div className="flex flex-col">
          <label htmlFor="lead-phone" className={labelBase}>
            Phone Number
          </label>
          <input
            id="lead-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={fields.phone}
            onChange={handleChange}
            placeholder="+91 98765 43210"
            className={`${inputBase} ${errors.phone ? inputError : inputNormal}`}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? 'err-phone' : undefined}
            style={{ fontFamily: 'Figtree, sans-serif' }}
          />
          <AnimatePresence>
            {errors.phone && (
              <motion.p
                id="err-phone"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="mt-1.5 flex items-center gap-1 text-xs text-[#cd3e2d]"
                role="alert"
                style={{ fontFamily: 'Figtree, sans-serif' }}
              >
                <AlertCircle className="h-3.5 w-3.5 flex-shrink-0" />
                {errors.phone}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Service Dropdown — full width */}
        <div className="flex flex-col sm:col-span-2">
          <label htmlFor="lead-service" className={labelBase}>
            What Are You Looking For?
          </label>
          <div className="relative">
            <select
              id="lead-service"
              name="service"
              value={fields.service}
              onChange={handleChange}
              className={`${inputBase} ${errors.service ? inputError : inputNormal} appearance-none pr-10 cursor-pointer`}
              aria-describedby={errors.service ? 'err-service' : undefined}
              style={{ fontFamily: 'Figtree, sans-serif' }}
            >
              <option value="">Select a service...</option>
              {Array.isArray(services) &&
                services.map((svc) => (
                  <option key={svc.id || svc.name} value={svc.name}>
                    {svc.name}
                  </option>
                ))}
              <option value="General Enquiry">General Enquiry</option>
            </select>
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </div>
          <AnimatePresence>
            {errors.service && (
              <motion.p
                id="err-service"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="mt-1.5 flex items-center gap-1 text-xs text-[#cd3e2d]"
                role="alert"
                style={{ fontFamily: 'Figtree, sans-serif' }}
              >
                <AlertCircle className="h-3.5 w-3.5 flex-shrink-0" />
                {errors.service}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Message — full width */}
        <div className="flex flex-col sm:col-span-2">
          <label htmlFor="lead-message" className={labelBase}>
            Message / Enquiry <span className="text-[#cd3e2d]">*</span>
          </label>
          <textarea
            id="lead-message"
            name="message"
            rows={compact ? 3 : 5}
            value={fields.message}
            onChange={handleChange}
            placeholder="Tell us about your current sales challenges, goals, or what you'd like to achieve..."
            className={`${inputBase} resize-none ${errors.message ? inputError : inputNormal}`}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'err-message' : undefined}
            style={{ fontFamily: 'Figtree, sans-serif' }}
          />
          <AnimatePresence>
            {errors.message && (
              <motion.p
                id="err-message"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="mt-1.5 flex items-center gap-1 text-xs text-[#cd3e2d]"
                role="alert"
                style={{ fontFamily: 'Figtree, sans-serif' }}
              >
                <AlertCircle className="h-3.5 w-3.5 flex-shrink-0" />
                {errors.message}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Submit Error */}
      <AnimatePresence>
        {submitError && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="mt-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            role="alert"
            aria-live="assertive"
            style={{ fontFamily: 'Figtree, sans-serif' }}
          >
            <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
            <span>{submitError}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Submit Button */}
      <div className="mt-6">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#cd3e2d] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#b8351f] focus:outline-none focus:ring-2 focus:ring-[#cd3e2d] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          style={{ fontFamily: 'Outfit, sans-serif' }}
          aria-live="polite"
          aria-label={loading ? 'Submitting your enquiry...' : 'Send your enquiry'}
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Send Enquiry
            </>
          )}
        </button>
        <p className="mt-3 text-center text-xs text-gray-400" style={{ fontFamily: 'Figtree, sans-serif' }}>
          We respond within one business day. No spam, ever.
        </p>
      </div>
    </motion.form>
  );
}