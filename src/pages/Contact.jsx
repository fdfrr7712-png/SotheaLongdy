import React, { useState } from 'react';
import {
  HiMail,
  HiLocationMarker,
  HiInformationCircle,
  HiExclamationCircle,
} from 'react-icons/hi';
import { profile } from '../data/profile';
import SectionHeader from '../components/common/SectionHeader';
import SocialLinks from '../components/common/SocialLinks';
import { useLanguage } from '../context/LanguageContext';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | not_connected | error
  const { t } = useLanguage();

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = t.contact.form.nameRequired;
    }
    if (!formData.email.trim()) {
      newErrors.email = t.contact.form.emailRequired;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t.contact.form.emailInvalid;
    }
    if (!formData.subject.trim()) {
      newErrors.subject = t.contact.form.subjectRequired;
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = t.contact.form.messageMin;
    }
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status === 'not_connected' || status === 'error') {
      setStatus('idle');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      return;
    }

    setErrors({});
    setStatus('not_connected');
  };

  const inputClass = (field) =>
    `mt-1.5 w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:outline-none focus:ring-2 dark:bg-slate-950 dark:text-white dark:placeholder-slate-500 ${
      errors[field]
        ? 'border-red-500 focus:ring-red-500/30'
        : 'border-slate-300 focus:border-blue-600 focus:ring-blue-500/30 dark:border-slate-700 dark:focus:border-blue-400'
    }`;

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeader
        title={t.contact.title}
        highlight={t.contact.highlight}
        subtitle={t.contact.subtitle}
      />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Contact Info */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {t.contact.infoTitle}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {t.contact.infoNote}
            </p>

            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                  <HiMail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t.contact.emailLabel}
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-sm font-medium text-slate-900 hover:text-blue-600 dark:text-white dark:hover:text-blue-400"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                  <HiLocationMarker className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t.contact.locationLabel}
                  </p>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    {t.contact.locationValue}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-100 pt-6 dark:border-slate-800">
              <p className="mb-3 text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {t.contact.socialLabel}
              </p>
              <SocialLinks links={profile.socialLinks} />
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900"
          >
            {status === 'not_connected' && (
              <div
                role="status"
                className="mb-6 flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-300"
              >
                <HiInformationCircle className="mt-0.5 h-5 w-5 shrink-0" />
                <div>
                  <p className="font-semibold">{t.contact.notConnectedTitle}</p>
                  <p className="mt-0.5 text-xs">
                    {t.contact.notConnectedDesc}{' '}
                    <a
                      href={`mailto:${profile.email}`}
                      className="font-semibold underline hover:text-amber-700 dark:hover:text-amber-200"
                    >
                      {profile.email}
                    </a>
                    .
                  </p>
                </div>
              </div>
            )}

            {status === 'error' && Object.keys(errors).length > 0 && (
              <div
                role="alert"
                className="mb-6 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
              >
                <HiExclamationCircle className="mt-0.5 h-5 w-5 shrink-0" />
                <p>{t.contact.fixErrorsAlert}</p>
              </div>
            )}

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  {t.contact.form.nameLabel}
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={t.contact.form.namePlaceholder}
                  aria-invalid={Boolean(errors.name)}
                  className={inputClass('name')}
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  {t.contact.form.emailLabel}
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={t.contact.form.emailPlaceholder}
                  aria-invalid={Boolean(errors.email)}
                  className={inputClass('email')}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="subject"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                {t.contact.form.subjectLabel}
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={formData.subject}
                onChange={handleChange}
                placeholder={t.contact.form.subjectPlaceholder}
                aria-invalid={Boolean(errors.subject)}
                className={inputClass('subject')}
              />
              {errors.subject && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="mt-5">
              <label
                htmlFor="message"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                {t.contact.form.messageLabel}
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder={t.contact.form.messagePlaceholder}
                aria-invalid={Boolean(errors.message)}
                className={inputClass('message')}
              />
              {errors.message && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="mt-6">
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:bg-blue-500 dark:hover:bg-blue-600 dark:focus:ring-offset-slate-950 sm:w-auto"
              >
                {t.contact.form.submit}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
