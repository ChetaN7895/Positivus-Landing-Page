import React from "react";

const Section = ({ id, children }) => {
  return (
    <section
      id={id} // valid HTML attribute
      className="px-5 flex justify-center overflow-hidden lg:block"
    >
      <div className="w-full max-w-[1280px] mx-auto">
        {children} {/* safe to render children */}
      </div>
    </section>
  );
};

export default Section;
