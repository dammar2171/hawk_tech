import { Mail, Phone } from "lucide-react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";

const contactLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61595294715084",
    icon: FaFacebookF,
    color: "bg-[#1877F2]",
    external: true,
  },
  {
    label: "Instagram",
    href: "https://instagram.com/your-page",
    icon: FaInstagram,
    color: "bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]",
    external: true,
  },
  {
    label: "Call us",
    href: "tel:+9779747968501",
    icon: Phone,
    color: "bg-blue-500",
    external: false,
  },
  {
    label: "Email us",
    href: "mailto:Info.hawktechit@gmail.com",
    icon: Mail,
    color: "bg-red-500",
    external: false,
  },
];

export default function FloatingContact() {
  return (
    <aside
      aria-label="Quick contact"
      className="fixed right-0 top-1/2 z-50 flex -translate-y-1/2 flex-col gap-3 rounded-l-2xl border border-r-0 border-[var(--brand-border)] bg-[var(--brand-surface)] p-2 shadow-lg"
    >
      {contactLinks.map(({ label, href, icon: Icon, color, external }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          title={label}
          {...(external && { target: "_blank", rel: "noopener noreferrer" })}
          className={`flex h-10 w-10 items-center justify-center rounded-full text-white transition-transform duration-200 hover:scale-110 ${color}`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </a>
      ))}
    </aside>
  );
}
