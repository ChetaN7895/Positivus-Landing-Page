import React, { useState, useRef, useEffect } from "react";

const AccordionItem = ({ index, title, description }) => {
  const [isOpen, setIsOpen] = useState(false);
  const itemRef = useRef(null);

  const toggleAccordion = () => {
    setIsOpen((prev) => !prev);
  };

  useEffect(() => {
    if (itemRef.current) {
      if (isOpen) {
        itemRef.current.style.height =
          itemRef.current.scrollHeight + "px";
      } else {
        itemRef.current.style.height = "160px";
      }
    }
  }, [isOpen]);

  return (
    <div
      ref={itemRef}
      className={`
        h-[160px] overflow-hidden w-full 
        transition-all duration-500 
        mb-[30px] rounded-[45px] 
        border border-[#191A23]
        ${isOpen ? "bg-[#9FE870]" : "bg-[#F3F3F3]"}
      `}
      style={{ boxShadow: "0px 6px 0px #191A23" }}
    >
      <button
        className="w-full h-[160px] flex items-center justify-between px-[60px] cursor-pointer"
        aria-expanded={isOpen}
        onClick={toggleAccordion}
      >
        <div className="flex items-center gap-[25px] text-[#191A23]">
          <span className="hidden sm:block text-6xl font-semibold">
            {String(index).padStart(2, "0")}
          </span>
          <span className="text-xl font-medium">
            {title}
          </span>
        </div>

        {/* Icon Circle */}
        <div className="w-[58px] h-[58px] flex justify-center items-center rounded-full border border-[#191A23] bg-white">
          <div
            className={`accordion-icon relative h-10 w-10 transition-transform duration-300 flex justify-center items-center ${
              isOpen ? "rotate-180 collapsed" : ""
            }`}
          />
        </div>
      </button>

      {/* Content */}
      <div className="px-[60px] text-[#191A23]">
        <div className="w-full h-[2px] bg-[#191A23]"></div>
        <p className="mt-5 pb-[60px] leading-relaxed">
          {description}
        </p>
      </div>

      {/* Scoped CSS */}
      <style jsx>{`
        .accordion-icon::before,
        .accordion-icon::after {
          content: "";
          position: absolute;
          background-color: #191a23;
          transition: opacity 0.3s ease;
        }

        .accordion-icon::before {
          width: 100%;
          height: 6px;
          left: 0;
          top: calc(50% - 3px);
        }

        .accordion-icon::after {
          width: 6px;
          height: 100%;
          left: calc(50% - 3px);
          top: 0;
        }

        .collapsed::after {
          opacity: 0;
        }
      `}</style>
    </div>
  );
};

export default AccordionItem;
