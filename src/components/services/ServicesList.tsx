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

export default function ServicesList() {
  return (
    <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service) => (
        <ServiceCard
          key={service.title}
          {...service}
        />
      ))}
    </div>
  );
}