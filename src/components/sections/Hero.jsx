import React from "react";
import Section from "./Section";
import HeroIlust from "../../assets/pics/hero.svg";

const Hero = () => {
  return (
    <Section id="home">
      <div
        className="relative flex flex-col-reverse items-center md:flex-row"
        id="hero"
      >
        {/* Left Content */}
        <div className="row items-center py-5 md:w-6/12 md:pb-20 md:pt-10">
          <div className="text-left space-y-3">
            <h1 className="text-4xl font-medium leading-none md:text-6xl text-center md:text-left">
              Navigating the <br />
              digital landscape <br />
              for success
            </h1>

            <p className="mt-6 mb-8 text-lg font-normal leading-7 sm:mb-12 text-center md:text-left md:pr-12">
              Our digital marketing agency helps businesses grow and succeed
              online through a range of services including SEO, PPC, social
              media marketing, and content creation.
            </p>

            <div className="w-full justify-center md:justify-start items-center inline-flex">
              <a
                href="https://github.com/ChetaN7895/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-5 bg-zinc-900 hover:bg-white rounded-2xl text-center text-white hover:text-black border text-xl font-normal leading-7 transition duration-300"
              >
                Book a consultation
              </a>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex items-center py-5 md:w-6/12 md:pb-20 md:pt-10">
          <img
            src={HeroIlust}
            alt="Hero Illustration"
            loading="eager"
            className="w-full h-auto"
          />
        </div>
      </div>
    </Section>
  );
};

export default Hero;
