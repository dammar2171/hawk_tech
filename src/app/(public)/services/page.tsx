import ServicesList from "@/components/services/ServicesList";
import Cta from "@/components/services/Cta";

const ServicePage = () => {
  return (
    <>
      <div
        className="relative bg-cover bg-center bg-no-repeat px-5 py-12 sm:px-8 lg:px-14 lg:py-22"
        style={{
          backgroundImage: "url('/services/service.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-brand-navy/70" />
        <div className="relative mx-auto max-w-3xl">
          <h1 className="text-center text-white">Our Services</h1>
          <p className="mt-5 text-center font-light leading-8 text-white/90">
            We combine thoughtful strategy, reliable engineering, and modern
            technology to help your business move forward.
          </p>
        </div>
      </div>
      <div className="bg-brand-off-white px-5 py-12 sm:px-8 lg:px-14 lg:py-16">
        <div className="mx-auto max-w-[1280px]">
          <ServicesList />
        </div>
      </div>
      <Cta />
    </>
  );
};

export default ServicePage;
