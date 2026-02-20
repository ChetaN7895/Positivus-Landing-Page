import MainLayout from "../layouts/MainLayout";
import Sponsors from "../components/sections/Sponsors";
import Services from "../components/sections/Services";

const About = () => {
  return (
    <MainLayout title="About us">
      <main className="space-y-20">
        <div className="py-8 px-4 mx-auto max-w-screen-xl lg:py-16 lg:px-3">
          <div
            className="relative flex flex-col-reverse items-center md:flex-row"
            id="hero"
          >
            <div className="row items-center py-5 md:pb-20 md:pt-10">
              <div className="text-center space-y-10">
                <h2 className="text-5xl font-medium leading-none md:text-6xl">
                  We Navigate the <br />
                  digital landscape <br />
                  for success
                </h2>

                <p className="mt-6 mb-8 text-xl font-normal leading-7 sm:mb-12">
                  Our digital marketing agency helps businesses grow and
                  succeed online through a range of services including SEO,
                  PPC, social media marketing, and content creation.
                </p>

                <a
                  href="https://github.com/ChetaN7895"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex gap-2.5 px-9 py-5 bg-zinc-900 text-white hover:bg-white hover:text-black border rounded-2xl"
                >
                  <h2 className="text-xl font-normal leading-7">
                    Book a consultation
                  </h2>
                </a>
              </div>
            </div>
          </div>
        </div>

        <Sponsors />
        <Services />
      </main>
    </MainLayout>
  );
};

export default About;
