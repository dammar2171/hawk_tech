import { Mail, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const contactLinks = [
  {
    label: "Chat on WhatsApp",
    href: "https://wa.me/9779800000000",
    icon: FaWhatsapp,
    color: "bg-[#25D366]",
    external: true,
  },
  {
    label: "Call us",
    href: "tel:+9779800000000",
    icon: Phone,
    color: "bg-blue-500",
    external: false,
  },
  {
    label: "Email us",
    href: "mailto:info@hawktech.com",
    icon: Mail,
    color: "bg-red-500",
    external: false,
  },
];

export default function FloatingContact() {
  return (
    <aside
      aria-label="Quick contact"
      className="fixed right-0 top-1/2 z-50 flex -translate-y-1/2 flex-col gap-3 rounded-l-2xl bg-white p-2.5 shadow-lg"
    >
      {contactLinks.map(({ label, href, icon: Icon, color, external }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          title={label}
          {...(external && { target: "_blank", rel: "noopener noreferrer" })}
          className={`flex h-11 w-11 items-center justify-center rounded-full text-white transition-transform duration-200 hover:scale-110 ${color}`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </a>
      ))}
    </aside>
  );
}
