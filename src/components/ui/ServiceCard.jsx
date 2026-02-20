import React from "react";

const ServiceCard = ({
  index,
  titleTop,
  titleBottom,
  img,
  alt,
  link,
}) => {
  const isGreen = index % 2 === 0;

  return (
    <div
      className={`
        rounded-[45px] border border-black
        px-10 py-12
        flex justify-between items-center
        transition duration-300
        ${isGreen ? "bg-[#B9FF66]" : "bg-[#F3F3F3]"}
      `}
      style={{ boxShadow: "0px 6px 0px #191A23" }}
    >
      
      {/* Left Content */}
      <div className="flex flex-col gap-10">

        {/* Title */}
        <div className="text-[28px] font-medium leading-snug">
          <span className="bg-[#B9FF66] px-2 rounded-md">
            {titleTop}
          </span>
          <br />
          <span className="bg-[#B9FF66] px-2 rounded-md">
            {titleBottom}
          </span>
        </div>

        {/* Learn More */}
        <a
          href={link}
          className="flex items-center gap-3 text-black font-medium"
        >
          <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-lg">
            ↗
          </div>
          Learn more
        </a>

      </div>

      {/* Image */}
      <img src={img} alt={alt} className="w-[180px]" />

    </div>
  );
};

export default ServiceCard;
