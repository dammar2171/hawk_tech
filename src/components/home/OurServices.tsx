import ServiceCard from "@/components/services/ServiceCard";
import { getAllServices } from "@/data/services";

export default function OurServices() {
  const services = getAllServices();

  return (
    <section className="section-padding bg-[var(--brand-white)]">
      <div className="container-main">
        {/* Section Heading */}
        <div className="mb-12 flex flex-col items-center gap-6 text-center">
          <div className="max-w-2xl">
            <p
              className="mb-8 text-xl font-bold uppercase tracking-[0.15em] text-[#1945E8]"
              style={{ color: "#1945E8" }}
            >
              Our Services
            </p>

            <h2
              className="text-center text-h2 font-bold text-[var(--brand-navy)]"
              style={{ fontWeight: 700 }}
            >
              Everything Your Business Needs to Grow Digitally
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-center text-lg font-bold leading-8 text-[var(--brand-text-secondary)]">
              From powerful websites and mobile applications to creative design
              and digital marketing,
              <br /> we deliver the digital expertise your business needs to
              grow, connect, and stand out.
            </p>
          </div>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
