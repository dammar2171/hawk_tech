import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/9779747968501?text=Hello%20HawkTech"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="wa-float group fixed bottom-6 right-6 z-50 flex items-center gap-3"
    >
      {/* Tooltip label */}
      <span className="pointer-events-none translate-x-3 whitespace-nowrap rounded-full bg-[var(--brand-surface)] px-4 py-2 text-sm font-semibold text-[var(--brand-text-primary)] opacity-0 shadow-lg ring-1 ring-[var(--brand-border)] transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
        Chat with us 👋
      </span>

      {/* Button */}
      <span className="relative flex h-14 w-14 items-center justify-center">
        {/* Pulse rings */}
        <span
          aria-hidden="true"
          className="wa-ring absolute inset-0 rounded-full bg-[#25D366]"
        />
        <span
          aria-hidden="true"
          className="wa-ring-delay absolute inset-0 rounded-full bg-[#25D366]"
        />

        {/* Main circle */}
        <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#4ADE80] to-[#16A34A] text-white shadow-[0_8px_24px_rgba(37,211,102,0.5)] ring-4 ring-[var(--brand-surface)]/70 transition-transform duration-300 group-hover:scale-110">
          <MessageCircle
            className="wa-wiggle h-7 w-7"
            fill="currentColor"
            aria-hidden="true"
          />
        </span>

        {/* Notification badge */}
        <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[11px] font-bold text-white ring-2 ring-white">
          1
        </span>
      </span>
    </a>
  );
}
