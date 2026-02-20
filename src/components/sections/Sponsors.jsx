import React from "react";
import Section from "./Section";

import s1 from "../../assets/company/company-logo1.svg";
import s2 from "../../assets/company/company-logo2.svg";
import s3 from "../../assets/company/company-logo3.svg";
import s4 from "../../assets/company/company-logo4.svg";
import s5 from "../../assets/company/company-logo5.svg";
import s6 from "../../assets/company/company-logo6.svg";

const sponsors = [
  { id: 1, logo: s6, alt: "Amazon logo" },
  { id: 2, logo: s5, alt: "Dribbble logo" },
  { id: 3, logo: s4, alt: "HubSpot logo" },
  { id: 4, logo: s3, alt: "Notion logo" },
  { id: 5, logo: s2, alt: "Netflix logo" },
  { id: 6, logo: s1, alt: "Zoom logo" },
];

const Sponsors = () => {
  return (
    <Section id="sponsors">
      <div className="flex-row items-center">
        <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-6">
          {sponsors.map((sponsor) => (
            <div
              key={sponsor.id}
              className="p-4 grayscale transition duration-200 hover:grayscale-0"
            >
              <img
                src={sponsor.logo}
                alt={sponsor.alt}
                loading="lazy"
                className="h-12 w-auto mx-auto"
              />
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Sponsors;
