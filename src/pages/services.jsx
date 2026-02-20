import MainLayout from "../layouts/MainLayout";
import Card from "../components/ui/Card";
import ServiceCard from "../components/ui/ServiceCard";

import c1 from "../assets/pics/card-pic1.png";


const services = [
  {
    index: 1,
    titleTop: "Search Engine",
    titleBottom: "Optimization",
    img: c1,
    alt: "SEO",
    description:
      "We optimize your website to rank higher in search engine results pages...",
    benefits: [
      "Increased organic traffic",
      "Higher website rankings",
      "Better user experience",
      "Increased brand visibility",
    ],
    cta: "Get SEO Audit",
    link: "/services/seo",
  },
  // Keep rest same...
];

const ServicesPage = () => {
  return (
    <MainLayout
      title="Our Services | Positivus"
      description="Explore our comprehensive range of digital marketing services."
    >
      <div className="py-16 px-4 mx-auto max-w-screen-xl lg:py-24 lg:px-6">
        <div className="text-center mb-16">
          <h1 className="mb-4 text-5xl font-medium md:text-6xl">
            Our Services
          </h1>
          <p className="text-xl mx-auto max-w-3xl">
            At Positivus, we offer a comprehensive range of digital marketing services.
          </p>
        </div>

        <div className="space-y-24">
          {services.map((service, index) => (
            <div
              key={index}
              className={`service-item ${
                index % 2 === 1
                  ? "bg-gray-100 py-16 -mx-4 px-4 md:-mx-6 md:px-6"
                  : ""
              }`}
            >
              <div className="mb-12">
                <ServiceCard {...service} />
              </div>

              <div className="grid md:grid-cols-2 gap-10 px-4">
                <div>
                  <h3 className="text-2xl font-medium mb-4">
                    What we offer
                  </h3>
                  <p className="mb-6">{service.description}</p>

                  <a
                    href={service.link}
                    className="inline-flex items-center px-8 py-4 bg-green text-dark rounded-2xl hover:bg-dark hover:text-white transition-all font-medium"
                  >
                    {service.cta}
                    <ArrowIcon />
                  </a>
                </div>

                <div className="bg-gray-100 rounded-2xl p-8">
                  <h3 className="text-2xl font-medium mb-4">Benefits</h3>
                  <ul className="space-y-4">
                    {service.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start">
                        <CheckIcon />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 text-center">
          <Card>
            <div className="p-10 md:p-16">
              <h2 className="text-3xl md:text-4xl font-medium mb-6">
                Ready to transform your digital presence?
              </h2>
              <p className="mb-10 text-xl max-w-2xl mx-auto">
                Contact us today to discuss your digital marketing needs.
              </p>

              <a
                href="/contact"
                className="inline-flex items-center px-10 py-5 bg-dark text-white rounded-2xl hover:bg-green hover:text-dark transition-all font-medium text-xl"
              >
                Get in touch
              </a>
            </div>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
};

export default ServicesPage;
