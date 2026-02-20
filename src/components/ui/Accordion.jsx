import React from "react";
import AccordionItem from "./AccordionItem";

const content = [
  {
    index: 1,
    title: "Consultation",
    description:
      "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.",
  },
  {
    index: 2,
    title: "Research and Strategy Developement",
    description:
      "After the consultation, we will conduct thorough research to identify your target audience, competitors, and industry trends. This will help us develop a comprehensive strategy to achieve your business goals.",
  },
];

const Accordion = () => {
  return (
    <div>
      {content.map((item) => (
        <AccordionItem
          key={item.index}   
          index={item.index}
          title={item.title}
          description={item.description}
        />
      ))}
    </div>
  );
};

export default Accordion;
