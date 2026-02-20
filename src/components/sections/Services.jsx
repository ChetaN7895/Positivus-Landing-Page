import React from "react";
import SectionTitle from "../ui/SectionTitle";
import ServiceCard from "../ui/ServiceCard";
import Section from "./Section";

import c1 from "../../assets/pics/card-pic1.png";
import c2 from "../../assets/pics/card-pic2.png";

const cards = [
  {
    id: 1,
    index: 1,
    titleTop: "Search Engine",
    titleBottom: "Optimization",
    img: c1,
    alt: "SEO",
    link: "https://google.com",
  },
  {
    id: 2,
    index: 2,
    titleTop: "Pay-per-click",
    titleBottom: "advertising",
    img: c2,
    alt: "PPC",
    link: "https://google.com",
  },
];

const description =
  "At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include";

const Services = () => {
  return (
    <Section id="services">
      <div className="mt-[140px] mb-5">
        <SectionTitle
          sectionTitle="Services"
          description={description}
        />

        <div className="grid lg:grid-cols-2 lg:grid-rows-1 gap-5">
          {cards.map((card) => (
            <ServiceCard
              key={card.id}   // ✅ Important for React
              index={card.index}
              titleTop={card.titleTop}
              titleBottom={card.titleBottom}
              img={card.img}
              alt={card.alt}
              link={card.link}
            />
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Services;
