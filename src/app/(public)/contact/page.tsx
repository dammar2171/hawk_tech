
"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";

const services = [
  "Web Development",
  "Mobile App Development",
  "UI/UX Design",
  "Graphic Design",
  "Video Editing",
  "Digital Marketing",
  "Other",
];

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

type FormState = typeof initialForm;
type FormField = keyof FormState;
type FormErrors = Partial<Record<FormField, string>>;

export default function ContactPage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { value } = e.currentTarget;
    const name = e.currentTarget.name as FormField;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setSubmitted(false);
  };

  const validateForm = (): FormErrors => {
    const newErrors: FormErrors = {};

    // Full name validation
    if (!form.fullName.trim()) {
      newErrors.fullName = "Please enter your full name.";
    } else if (form.fullName.trim().length < 2) {
      newErrors.fullName = "Name must be at least 2 characters.";
    }

    // Email validation
    if (!form.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    // Phone validation
    if (!form.phone.trim()) {
      newErrors.phone = "Please enter your phone number.";
    } else {
      const digits = form.phone.replace(/\D/g, "");

      if (digits.length < 7 || digits.length > 15) {
        newErrors.phone = "Please enter a valid phone number.";
      }
    }

    // Service validation
    if (!form.service) {
      newErrors.service = "Please select a service.";
    }

    // Message validation
    if (!form.message.trim()) {
      newErrors.message = "Please tell us about your project.";
    } else if (form.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters.";
    }

    return newErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);

    // Connect your backend API here to send the form data.
    console.log("Contact form data:", form);
  };

  // Reusable input styling
  const inputClass = (field: FormField) =>
    `w-full rounded-xl border px-4 py-3.5 text-[15px]
    text-[#111827] placeholder:text-gray-400
    outline-none transition-all duration-200
    ${errors[field]
      ? "border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-4 focus:ring-red-100"
      : "border-gray-200 bg-gray-50/70 hover:border-gray-300 focus:border-[#1945E8] focus:bg-white focus:ring-4 focus:ring-[#1945E8]/10"
    }`;

  const labelClass =
    "mb-2 block text-sm font-semibold text-[#111827]";

  const renderError = (field: FormField, id: string) =>
    errors[field] ? (
      <p id={id} className="mt-1.5 text-xs font-medium text-red-600">
        {errors[field]}
      </p>
    ) : null;

  return (
    <main className="min-h-screen bg-white text-[#111827]">
      <section className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 sm:py-16 lg:px-14 lg:py-20">

        {/* Page Header */}
        <div className="mb-12 max-w-5xl sm:mb-16">
          <p className="mb-5 text-lg font-bold uppercase tracking-[0.12em] text-[--brand-navy]">
            Contact Us
          </p>

          <h1 className="text-[clamp(2.8rem,7.5vw,6.5rem)] font-semibold leading-[0.98] tracking-[-0.065em]">
            Let&apos;s build{" "}
            <span className="text-[#1945E8]">
              together
            </span>
          </h1>

          <p className="mt-6 max-w-3xl text-base font-semibold leading-7 text-gray-600 sm:text-lg sm:leading-8 lg:text-xl">
            Have an idea, a project, or a business challenge?
            Let&apos;s talk about how HawkTech can help you
            turn it into something meaningful.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">

          {/* Left Side - Illustration */}
          <div className="relative">
            <div className="relative h-[360px] overflow-hidden rounded-2xl sm:h-[460px] lg:h-full lg:min-h-[650px]">
              <img
                src="/contactUsPg.png"
                alt="Team members collaborating on a project"
                className="absolute inset-0 h-full w-full object-cover"
              />



              {/* Image Caption */}
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <p className="max-w-sm text-2xl font-bold leading-snug text-[#1945E8]sm:text-3xl">
                  Good ideas start with a conversation.
                </p>

                <p className="mt-3 text-sm  font-semibold leading-6 text-[#1945E8]">
                  Let&apos;s create something that makes a difference.
                </p>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="py-1 lg:py-3">

            {/* Form Heading */}
            <div className="mb-8">
              <h2 className="text-3xl font-medium tracking-[-0.04em] sm:text-4xl lg:text-[2.8rem]">
                Tell us about{" "}
                <span className="text-[#1945E8]">
                  your project
                </span>
              </h2>

              <p className="mt-4 max-w-xl text-base  font-semibold leading-7 text-gray-600">
                Share a few details with us. Our team will
                get back to you to discuss your ideas and
                the next steps.
              </p>
            </div>

            {/* Success Message */}
            {submitted ? (
              <div
                role="status"
                className="rounded-2xl border border-green-200 bg-green-50 p-6"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-5 w-5"
                      aria-hidden="true"
                    >
                      <path
                        d="m5 12 4 4L19 6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  <div>
                    <h3 className="font-semibold text-green-900">
                      Thank you for reaching out!
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-green-800">
                      Your form has been successfully submitted. We will review your message and get back to you as soon as possible.
                    </p>

                    <button
                      type="button"
                      onClick={() => {
                        setForm(initialForm);
                        setSubmitted(false);
                      }}
                      className="mt-4 text-sm font-semibold text-green-900 underline underline-offset-4"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              </div>
            ) : (

              /* Contact Form Card */
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_8px_40px_rgba(17,24,39,0.04)] sm:p-7 lg:p-8"
              >

                {/* Form Card Header */}
                <div className="mb-7 flex items-center justify-between border-b border-gray-100 pb-5">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-[#111827]">
                      Project inquiry
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      Fill in your details below.
                    </p>
                  </div>

                  <span className="rounded-full bg-[#1945E8]/[0.07] px-3 py-1.5 text-xs font-semibold text-[#1945E8]">
                    Get in touch
                  </span>
                </div>

                <div className="space-y-5">

                  {/* Full Name & Email */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                    {/* Full Name */}
                    <div>
                      <label htmlFor="fullName" className={labelClass}>
                        Full name <span className="text-red-500">*</span>
                      </label>

                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        placeholder="e.g. John Smith"
                        value={form.fullName}
                        onChange={handleChange}
                        className={inputClass("fullName")}
                        aria-invalid={!!errors.fullName}
                        aria-describedby={
                          errors.fullName ? "fullName-error" : undefined
                        }
                      />

                      {renderError("fullName", "fullName-error")}
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className={labelClass}>
                        Email address <span className="text-red-500">*</span>
                      </label>

                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="e.g. john@example.com"
                        value={form.email}
                        onChange={handleChange}
                        className={inputClass("email")}
                        aria-invalid={!!errors.email}
                        aria-describedby={
                          errors.email ? "email-error" : undefined
                        }
                      />

                      {renderError("email", "email-error")}
                    </div>
                  </div>

                  {/* Phone & Service */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                    {/* Phone Number */}
                    <div>
                      <label htmlFor="phone" className={labelClass}>
                        Phone number <span className="text-red-500">*</span>
                      </label>

                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="e.g. +977 98XXXXXXXX"
                        value={form.phone}
                        onChange={handleChange}
                        className={inputClass("phone")}
                        aria-invalid={!!errors.phone}
                        aria-describedby={
                          errors.phone ? "phone-error" : undefined
                        }
                      />

                      {renderError("phone", "phone-error")}
                    </div>

                    {/* Service Selection */}
                    <div>
                      <label htmlFor="service" className={labelClass}>
                        Interested service <span className="text-red-500">*</span>
                      </label>

                      <select
                        id="service"
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        className={`${inputClass("service")} cursor-pointer ${!form.service ? "text-gray-400" : ""
                          }`}
                        aria-invalid={!!errors.service}
                        aria-describedby={
                          errors.service ? "service-error" : undefined
                        }
                      >
                        <option value="" disabled>
                          Select a service
                        </option>

                        {services.map((service) => (
                          <option
                            key={service}
                            value={service}
                            className="text-[#111827]"
                          >
                            {service}
                          </option>
                        ))}
                      </select>

                      {renderError("service", "service-error")}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className={labelClass}>
                      Tell us about your project{" "}
                      <span className="text-red-500">*</span>
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      placeholder="Describe your project, requirements, or how we can help you..."
                      value={form.message}
                      onChange={handleChange}
                      className={`${inputClass("message")} min-h-[140px] resize-y`}
                      aria-invalid={!!errors.message}
                      aria-describedby={
                        errors.message ? "message-error" : undefined
                      }
                    />

                    {renderError("message", "message-error")}

                    <p className="mt-1.5 text-right text-xs text-gray-400">
                      {form.message.length} characters
                    </p>
                  </div>

                  {/* Submit Button */}
                  <div className="border-t border-gray-100 pt-5">
                    <button
                      type="submit"
                      className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#1945E8] px-6 py-4 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#1236BD] hover:shadow-lg hover:shadow-[#1945E8]/15 focus:outline-none focus:ring-4 focus:ring-[#1945E8]/20"
                    >
                      Send message

                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      >
                        <path
                          d="M5 12h14m-6-6 6 6-6 6"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>

                    <p className="mt-4 text-center text-xs leading-5 text-gray-500">
                      By submitting this form, you agree to let
                      HawkTech contact you regarding your inquiry.
                    </p>
                  </div>

                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
