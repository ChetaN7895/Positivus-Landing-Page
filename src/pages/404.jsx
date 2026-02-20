import { Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

const NotFound = () => {
  return (
    <MainLayout title="404">
      <main className="space-y-20">
        <div
          className="relative flex flex-col-reverse items-center justify-center md:flex-row"
          id="hero"
        >
          <div className="row items-center py-5 md:pb-20 md:pt-10">
            <div className="flex justify-center py-5">
              <img src="/404.svg" width="50%" alt="404 Illustration" />
            </div>

            <div className="space-y-10 text-center">
              <h2 className="text-2xl font-medium leading-none md:text-4xl">
                Sorry, we couldn't find the page you were looking for
              </h2>

              <Link
                to="/"
                className="inline-flex gap-2.5 px-9 py-5 bg-black text-white hover:bg-white hover:text-black border rounded-2xl"
              >
                <h2 className="text-xl font-normal leading-7">
                  Go Back Home
                </h2>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </MainLayout>
  );
};

export default NotFound;
