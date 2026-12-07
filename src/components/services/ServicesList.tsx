import ServiceCard from "@/components/services/ServiceCard";
import { getAllServices } from "@/data/services";

export default function ServicesList() {
  const services = getAllServices();

  return (
    <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service) => (
        <ServiceCard key={service.slug} service={service} />
      ))}
    </div>
  );
}
