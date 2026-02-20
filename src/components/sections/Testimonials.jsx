import React from "react";
import SectionTitle from "../ui/SectionTitle";
import SwiperSlider from "../ui/SwiperSlider";
import Section from "./Section";

const Testimonials = () => {
  return (
    <Section id="testimonials">
      <div className="mt-20">
        <SectionTitle
          sectionTitle="Testimonials"
          description="Hear from Our Satisfied Clients: Read Our Testimonials to Learn More about Our Digital Marketing Services"
        />

        {/* Dark Container */}
        <div className="bg-[#191A23] rounded-[40px] py-20 px-10 mb-[150px]">
          <SwiperSlider />
        </div>
      </div>
    </Section>
  );
};

export default Testimonials;

