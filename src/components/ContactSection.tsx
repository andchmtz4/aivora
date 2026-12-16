import React, { useEffect, useId, useState } from 'react';
import { AlertCircle, Check, Copy, Info, Phone } from 'lucide-react';
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  SOLUTION_SELECT_OPTIONS,
  SolutionOption,
} from '../data/aivoraContent';

interface ContactSectionProps {
  selectedSolution: SolutionOption;
  onSolutionChange: (solution: SolutionOption) => void;
}

interface FormValues {
  fullName: string;
  businessEmail: string;
  company: string;
  website: string;
  solution: SolutionOption;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const WEBSITE_PATTERN = /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/\S*)?$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  const email = values.businessEmail.trim();
  if (!email) {
    errors.businessEmail = 'Please enter your business email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.businessEmail = 'Please enter a valid email address (for example, name@company.com).';
  }

  if (!values.company.trim()) {
    errors.company = 'Please enter your company name.';
  }

  const website = values.website.trim();
  if (website && !WEBSITE_PATTERN.test(website)) {
    errors.website = 'Please enter a valid website address (for example, yourcompany.com).';
  }

  if (!values.message.trim()) {
    errors.message = 'Please tell us a little about your project or goals.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Please provide a brief description of at least 10 characters.';
  }

  return errors;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedSolution,
  onSolutionChange,
}) => {
  const formId = useId();
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    businessEmail: '',
    company: '',
    website: '',
    solution: selectedSolution,
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [hasSubmittedAttempt, setHasSubmittedAttempt] = useState(false);
  const [showUnconnectedNotice, setShowUnconnectedNotice] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    setValues((prev) => ({
      ...prev,
      solution: selectedSolution,
    }));
  }, [selectedSolution]);

  const handleFieldChange = (
    field: keyof FormValues,
    value: string
  ) => {
    const nextValues: FormValues = {
      ...values,
      [field]: value,
    } as FormValues;

    setValues(nextValues);

    if (field === 'solution') {
      onSolutionChange(value as SolutionOption);
    }

    if (hasSubmittedAttempt || errors[field]) {
      const nextErrors = validateForm(nextValues);
      setErrors((prev) => ({
        ...prev,
        [field]: nextErrors[field],
      }));
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    if (!hasSubmittedAttempt && !values[field].trim()) {
      return;
    }
    const fieldErrors = validateForm(values);
    setErrors((prev) => ({
      ...prev,
      [field]: fieldErrors[field],
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setHasSubmittedAttempt(true);

    const validationErrors = validateForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      const firstErrorField = Object.keys(validationErrors)[0];
      const element = document.getElementById(`${formId}-${firstErrorField}`);
      element?.focus();
      return;
    }

    setShowUnconnectedNotice(true);
    setCopiedSummary(false);
  };

  const handleCopySummary = async () => {
    const summaryText = [
      `Name: ${values.fullName.trim()}`,
      `Business Email: ${values.businessEmail.trim()}`,
      `Company: ${values.company.trim()}`,
      values.website.trim() ? `Website: ${values.website.trim()}` : null,
      `Solution of Interest: ${values.solution}`,
      `Project Details: ${values.message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
    } catch {
      setCopiedSummary(false);
    }
  };

  const inputBaseClasses =
    'mt-2 block w-full rounded-sm border bg-white px-4 py-3 text-sm text-[#101820] placeholder:text-[#526777]/65 aivora-transition focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0';

  const getFieldBorderClass = (field: keyof FormValues) =>
    errors[field]
      ? 'border-[#8B2635] focus:border-[#8B2635] focus-visible:outline-[#8B2635]'
      : 'border-[#AAB9C1]/70 focus:border-[#101820] focus-visible:outline-[#526777]';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[#AAB9C1]/35 bg-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Consultation intro & visible phone */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.08em] text-[#526777]">
              Contact
            </p>
            <h2
              id="contact-heading"
              className="mt-4 font-display text-[clamp(1.9rem,3.3vw,2.75rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[#101820] text-balance"
            >
              Book a consultation.
            </h2>
            <p className="mt-5 text-base leading-[1.7] text-[#526777]">
              Tell us where manual tasks or slow response times are holding your team back.
              We will outline practical options tailored to your tools and workflow.
            </p>

            <div className="mt-10 border-t border-[#AAB9C1]/40 pt-8">
              <p className="text-xs font-semibold tracking-[0.06em] text-[#526777]">
                Speak with us directly
              </p>
              <a
                href={CONTACT_PHONE_HREF}
                className="mt-3 inline-flex min-h-[44px] items-center gap-3 font-display text-xl font-semibold tabular-nums tracking-[-0.015em] text-[#101820] aivora-transition hover:text-[#526777] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#526777]"
              >
                <Phone className="h-5 w-5 text-[#526777]" aria-hidden="true" />
                {CONTACT_PHONE_DISPLAY}
              </a>
              <p className="mt-2 text-sm leading-[1.6] text-[#526777]">
                Call directly to discuss your project or schedule an introductory call.
              </p>
            </div>
          </div>

          {/* Right column: Consultation form or honest unconnected notice */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-[#AAB9C1]/45 bg-[#F4F1EB]/55 p-6 sm:p-10">
              {showUnconnectedNotice ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="space-y-6"
                >
                  <div className="flex items-start gap-3.5 border-b border-[#AAB9C1]/45 pb-6">
                    <Info
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#526777]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-xl font-semibold tracking-[-0.015em] text-[#101820]">
                        Online form submission is not yet connected
                      </h3>
                      <p className="mt-2 text-sm leading-[1.7] text-[#526777] sm:text-[0.95rem]">
                        Your details have been validated, but this form is not currently
                        connected to a server, so nothing was sent or received online.
                      </p>
                      <p className="mt-2 text-sm leading-[1.7] text-[#101820] sm:text-[0.95rem]">
                        To schedule your consultation, please call us directly at{' '}
                        <a
                          href={CONTACT_PHONE_HREF}
                          className="font-semibold tabular-nums underline decoration-[#526777] underline-offset-4 hover:text-[#526777]"
                        >
                          {CONTACT_PHONE_DISPLAY}
                        </a>
                        .
                      </p>
                    </div>
                  </div>

                  <div className="rounded-sm border border-[#AAB9C1]/45 bg-white p-5">
                    <p className="text-xs font-semibold tracking-[0.06em] text-[#526777]">
                      Your prepared consultation details
                    </p>
                    <dl className="mt-3 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="text-xs text-[#526777]">Full name</dt>
                        <dd className="mt-0.5 font-medium text-[#101820]">{values.fullName}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#526777]">Business email</dt>
                        <dd className="mt-0.5 font-medium text-[#101820]">
                          {values.businessEmail}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#526777]">Company</dt>
                        <dd className="mt-0.5 font-medium text-[#101820]">{values.company}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#526777]">Solution of interest</dt>
                        <dd className="mt-0.5 font-medium text-[#101820]">{values.solution}</dd>
                      </div>
                      {values.website.trim() && (
                        <div className="sm:col-span-2">
                          <dt className="text-xs text-[#526777]">Website</dt>
                          <dd className="mt-0.5 font-medium text-[#101820]">{values.website}</dd>
                        </div>
                      )}
                      <div className="sm:col-span-2">
                        <dt className="text-xs text-[#526777]">Project notes</dt>
                        <dd className="mt-0.5 whitespace-pre-line text-[#101820]/90">
                          {values.message}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={CONTACT_PHONE_HREF}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#101820] px-6 py-3 text-sm font-medium text-white tabular-nums whitespace-nowrap shrink-0 aivora-transition hover:bg-[#526777] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526777]"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      Call {CONTACT_PHONE_DISPLAY}
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-[#AAB9C1] bg-white px-5 py-3 text-sm font-medium text-[#101820] whitespace-nowrap shrink-0 aivora-transition hover:border-[#101820] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526777] cursor-pointer"
                    >
                      {copiedSummary ? (
                        <>
                          <Check className="h-4 w-4 text-[#526777]" aria-hidden="true" />
                          Details copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-[#526777]" aria-hidden="true" />
                          Copy details
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowUnconnectedNotice(false)}
                      className="inline-flex min-h-[46px] items-center justify-center px-3 py-3 text-sm font-medium text-[#526777] whitespace-nowrap shrink-0 aivora-transition hover:text-[#101820] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526777] cursor-pointer"
                    >
                      Edit form
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor={`${formId}-fullName`}
                        className="block text-sm font-medium text-[#101820]"
                      >
                        Full name <span className="text-[#526777]">*</span>
                      </label>
                      <input
                        id={`${formId}-fullName`}
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        required
                        placeholder="Alex Morgan"
                        value={values.fullName}
                        onChange={(e) => handleFieldChange('fullName', e.target.value)}
                        onBlur={() => handleBlur('fullName')}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={
                          errors.fullName ? `${formId}-fullName-error` : undefined
                        }
                        className={`${inputBaseClasses} ${getFieldBorderClass('fullName')}`}
                      />
                      {errors.fullName && (
                        <p
                          id={`${formId}-fullName-error`}
                          role="alert"
                          className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#8B2635]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor={`${formId}-businessEmail`}
                        className="block text-sm font-medium text-[#101820]"
                      >
                        Business email <span className="text-[#526777]">*</span>
                      </label>
                      <input
                        id={`${formId}-businessEmail`}
                        name="businessEmail"
                        type="email"
                        autoComplete="email"
                        required
                        placeholder="name@yourcompany.com"
                        value={values.businessEmail}
                        onChange={(e) => handleFieldChange('businessEmail', e.target.value)}
                        onBlur={() => handleBlur('businessEmail')}
                        aria-invalid={Boolean(errors.businessEmail)}
                        aria-describedby={
                          errors.businessEmail ? `${formId}-businessEmail-error` : undefined
                        }
                        className={`${inputBaseClasses} ${getFieldBorderClass('businessEmail')}`}
                      />
                      {errors.businessEmail && (
                        <p
                          id={`${formId}-businessEmail-error`}
                          role="alert"
                          className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#8B2635]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.businessEmail}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor={`${formId}-company`}
                        className="block text-sm font-medium text-[#101820]"
                      >
                        Company <span className="text-[#526777]">*</span>
                      </label>
                      <input
                        id={`${formId}-company`}
                        name="company"
                        type="text"
                        autoComplete="organization"
                        required
                        placeholder="Company name"
                        value={values.company}
                        onChange={(e) => handleFieldChange('company', e.target.value)}
                        onBlur={() => handleBlur('company')}
                        aria-invalid={Boolean(errors.company)}
                        aria-describedby={
                          errors.company ? `${formId}-company-error` : undefined
                        }
                        className={`${inputBaseClasses} ${getFieldBorderClass('company')}`}
                      />
                      {errors.company && (
                        <p
                          id={`${formId}-company-error`}
                          role="alert"
                          className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#8B2635]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.company}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor={`${formId}-website`}
                        className="block text-sm font-medium text-[#101820]"
                      >
                        Website <span className="text-xs font-normal text-[#526777]">(optional)</span>
                      </label>
                      <input
                        id={`${formId}-website`}
                        name="website"
                        type="url"
                        autoComplete="url"
                        placeholder="https://yourcompany.com"
                        value={values.website}
                        onChange={(e) => handleFieldChange('website', e.target.value)}
                        onBlur={() => handleBlur('website')}
                        aria-invalid={Boolean(errors.website)}
                        aria-describedby={
                          errors.website ? `${formId}-website-error` : undefined
                        }
                        className={`${inputBaseClasses} ${getFieldBorderClass('website')}`}
                      />
                      {errors.website && (
                        <p
                          id={`${formId}-website-error`}
                          role="alert"
                          className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#8B2635]"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.website}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor={`${formId}-solution`}
                      className="block text-sm font-medium text-[#101820]"
                    >
                      Solution of interest
                    </label>
                    <select
                      id={`${formId}-solution`}
                      name="solution"
                      value={values.solution}
                      onChange={(e) => handleFieldChange('solution', e.target.value)}
                      className={`${inputBaseClasses} border-[#AAB9C1]/70 focus:border-[#101820] focus-visible:outline-[#526777]`}
                    >
                      {SOLUTION_SELECT_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor={`${formId}-message`}
                      className="block text-sm font-medium text-[#101820]"
                    >
                      Tell us about your project <span className="text-[#526777]">*</span>
                    </label>
                    <textarea
                      id={`${formId}-message`}
                      name="message"
                      rows={4}
                      required
                      placeholder="Share the workflows you want to improve, the tools you currently use, or what prompted your search."
                      value={values.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      onBlur={() => handleBlur('message')}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? `${formId}-message-error` : undefined
                      }
                      className={`${inputBaseClasses} resize-y min-h-[120px] ${getFieldBorderClass('message')}`}
                    />
                    {errors.message && (
                      <p
                        id={`${formId}-message-error`}
                        role="alert"
                        className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#8B2635]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] items-center justify-center rounded-sm bg-[#101820] px-7 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 aivora-transition hover:bg-[#526777] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526777] cursor-pointer"
                    >
                      Continue to Consultation
                    </button>

                    <p className="text-xs leading-[1.5] text-[#526777]">
                      Prefer to talk right away? Call{' '}
                      <a
                        href={CONTACT_PHONE_HREF}
                        className="font-medium text-[#101820] tabular-nums underline decoration-[#AAB9C1] underline-offset-4 hover:decoration-[#101820]"
                      >
                        {CONTACT_PHONE_DISPLAY}
                      </a>
                      .
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
