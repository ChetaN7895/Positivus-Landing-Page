import React from "react";

const SectionTitle = ({ sectionTitle, description, active = false }) => {
  return (
    <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center mb-16">
      
      {/* Highlighted Title */}
      <h2 className="text-[40px] font-semibold leading-tight text-[#191A23]">
        <span
          className={`px-4 py-1 rounded-lg ${
            active ? "bg-[#9FE870]" : "bg-[#B9FF66]"
          }`}
        >
          {sectionTitle}
        </span>
      </h2>

      {/* Description */}
      <p className="max-w-[580px] text-[#191A23] text-base leading-relaxed">
        {description}
      </p>

    </div>
  );
};

export default SectionTitle;
