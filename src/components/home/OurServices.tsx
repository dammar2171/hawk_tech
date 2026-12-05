
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ServiceCard from "@/components/services/ServiceCard";

const services = [
  {
    title: "Web Development",
    category: "Development",
    description:
      "We create responsive websites and web applications designed around your business needs.",
    image: "/services/web%20de.jpg",
    href: "/services/web-development",
  },
  {
    title: "Mobile App Development",
    category: "Mobile Solutions",
    description:
      "We build intuitive mobile applications that connect your business with people on the go.",
    image: "/services/app%20dev.jpg",
    href: "/services/mobile-development",
  },
  {
    title: "Graphic Design",
    category: "Creative Design",
    description:
      "We create visual identities and creative assets that give your brand a distinctive presence.",
    image: "/services/graphics.jpg",
    href: "/services/graphic-design",
  },
  {
    title: "Video Editing",
    category: "Visual Storytelling",
    description:
      "We turn raw footage into engaging videos for brands, businesses and digital platforms.",
    image: "/services/graphics.jpg",
    href: "/services/video-editing",
  },
  {
    title: "Digital Marketing",
    category: "Digital Growth",
    description:
      "We help businesses reach their audience through thoughtful digital content and campaigns.",
    image: "/services/dm.jpg",
    href: "/services/digital-marketing",
  },
];

export default function OurServices() {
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

            <p className="mx-auto mt-5 max-w-xl text-center text-lg  font-bold leading-8 text-[var(--brand-text-secondary)]">
              From powerful websites and mobile applications to creative design and digital marketing,<br /> we deliver the digital expertise your business needs to grow, connect, and stand out.
            </p>
          </div>


        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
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
