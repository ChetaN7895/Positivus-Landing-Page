import React from "react";
import testimonialsData from "../../data/clientData.json";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const SwiperSlider = () => {
  return (
    <section className="mt-20 px-4">

      {/* Dark Rounded Container */}
      <div className="bg-[#191A23] rounded-[45px] py-20 px-6 lg:px-20 relative overflow-hidden">

        <Swiper
          modules={[Pagination, Navigation]}
          loop={true}
          centeredSlides={true}
          spaceBetween={60}
          slidesPerView={1.5}
          navigation={{
            nextEl: ".custom-next",
            prevEl: ".custom-prev",
          }}
          pagination={{
            el: ".custom-pagination",
            clickable: true,
          }}
          breakpoints={{
            320: { slidesPerView: 1 },
            768: { slidesPerView: 1.2 },
            1024: { slidesPerView: 1.6 },
          }}
          className="pb-24"
          style={{
            "--swiper-pagination-color": "#B9FF66",
            "--swiper-pagination-bullet-inactive-color": "#ffffff",
            "--swiper-pagination-bullet-size": "10px",
          }}
        >
          {testimonialsData.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="flex flex-col items-center text-center">

                {/* Speech Bubble */}
                <div className="relative border border-[#B9FF66] rounded-[40px] px-10 py-12 text-white max-w-[750px] mb-14 bg-transparent">

                  <p className="text-base leading-relaxed text-gray-200">
                    "{item.comment}"
                  </p>

                  {/* Triangle Pointer */}
                  <div className="absolute -bottom-4 left-24 w-8 h-8 bg-[#191A23] border-l border-b border-[#B9FF66] rotate-45"></div>
                </div>

                {/* Name + Role */}
                <div>
                  <h4 className="text-[#B9FF66] font-semibold text-lg">
                    {item.name}
                  </h4>
                  <p className="text-gray-400 text-sm">
                    {item.role}
                  </p>
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Bottom Controls */}
        <div className="flex items-center justify-center gap-16 mt-10">

          <div className="custom-prev cursor-pointer text-white text-3xl hover:text-[#B9FF66] transition">
            ←
          </div>

          <div className="custom-pagination flex gap-3"></div>

          <div className="custom-next cursor-pointer text-white text-3xl hover:text-[#B9FF66] transition">
            →
          </div>

        </div>
      </div>
    </section>
  );
};

export default SwiperSlider;