import MainLayout from "../layouts/MainLayout";
import priceData from "../data/priceDats.json";
import Card from "../components/ui/Card";

const Pricing = () => {
  return (
    <MainLayout title="Our Pricing">
      <main className="space-y-20">
        <div className="py-8 px-4 mx-auto max-w-screen-xl lg:py-16 lg:px-3">
          <div className="mx-auto max-w-screen-md text-center mb-8 lg:mb-12">
            <h2 className="mb-4 text-4xl tracking-tight font-extrabold text-gray-900">
              Designed for business teams like yours
            </h2>
            <p className="mb-5 font-light text-gray-500 sm:text-xl">
              Here at Positivus we focus on markets where technology,
              innovation, and capital can unlock long-term value and drive
              economic growth.
            </p>
          </div>

          <div className="space-y-8 lg:grid lg:grid-cols-3 sm:gap-6 xl:gap-10 lg:space-y-0">
            {priceData.map((item, index) => (
              <Card key={index} isUnderline={true}>
                <div className="flex flex-col p-6 mx-auto max-w-lg text-center">
                  <h3 className="mb-4 text-2xl font-semibold">
                    {item.title}
                  </h3>

                  <p className="font-light text-gray-500 sm:text-lg">
                    {item.description}
                  </p>

                  <div className="flex justify-center items-baseline my-8">
                    <span className="mr-2 text-5xl font-extrabold">
                      ${item.price}
                    </span>
                    <span className="text-gray-500">/month</span>
                  </div>

                  <ul className="mb-8 space-y-4 text-left">
                    <li className="flex items-center space-x-3">
                      <CheckIcon />
                      <span>Individual configuration</span>
                    </li>

                    <li className="flex items-center space-x-3">
                      <CheckIcon />
                      <span>No setup, or hidden fees</span>
                    </li>

                    <li className="flex items-center space-x-3">
                      <CheckIcon />
                      <span>
                        Team size:{" "}
                        <span className="font-semibold">
                          {item.devCount}
                        </span>
                      </span>
                    </li>

                    <li className="flex items-center space-x-3">
                      <CheckIcon />
                      <span>
                        Premium support:{" "}
                        <span className="font-semibold">
                          {item.support}
                        </span>
                      </span>
                    </li>

                    <li className="flex items-center space-x-3">
                      <CheckIcon />
                      <span>
                        Free updates:{" "}
                        <span className="font-semibold">
                          {item.update}
                        </span>
                      </span>
                    </li>
                  </ul>

                  <a
                    href={item.link}
                    className="text-black hover:text-white bg-green hover:bg-black focus:ring-4 focus:ring-green-200 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
                  >
                    {item.action}
                  </a>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </MainLayout>
  );
};

export default Pricing;
