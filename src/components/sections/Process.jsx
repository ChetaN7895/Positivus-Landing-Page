import React from "react";
import Accordion from "../ui/Accordion";
import SectionTitle from "../ui/SectionTitle";
import Section from "./Section";

const description = "Step-by-Step Guide to Achieving Your Business Goals";

const Process = () => {
  return (
    <Section id="process">
      <div className="mt-[140px]">
        <SectionTitle
          sectionTitle="Our Working Process"
          description={description}
        />
        <Accordion />
      </div>
    </Section>
  );
};

export default Process;
