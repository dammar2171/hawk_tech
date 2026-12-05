
import ServiceCard from "@/components/services/ServiceCard";

const services = [
  {
    title: "Web Development",
    category: "Development",
    description:
      "We create modern, responsive websites and web applications designed around your business needs.",
    image: "/services/web%20de.jpg",
    href: "/services/web-development",
  },
  {
    title: "Mobile App Development",
    category: "Mobile Solutions",
    description:
      "We build intuitive mobile applications that bring your ideas to life and connect you with your users.",
    image: "/services/app%20dev.jpg",
    href: "/services/mobile-development",
  },
  {
    title: "Graphic Design",
    category: "Creative Design",
    description:
      "We create visual identities and creative assets that help your brand communicate with clarity.",
    image: "/services/graphics.jpg",
    href: "/services/graphic-design",
  },
];

export default function ServicesSection() {
  return (
    <section className="section-padding bg-[var(--brand-off-white)]">
      <div className="container-main">

        <div className="mb-12">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-[var(--brand-blue)]">
            What We Do
          </p>

          <h2 className="max-w-2xl text-h2 text-[var(--brand-navy)]">
            Thoughtful solutions for your digital needs.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard
              key={service.title}
              {...service}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
