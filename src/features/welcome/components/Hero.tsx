import { IconBrandIntentui } from "@intentui/icons";

const Hero = () => {
  return (
    <>
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold text-blue-600 mb-4">
        Built for Speed.
        <br />
        Designed for Clarity.
      </h1>

      <p className="text-lg text-gray-600 mb-8 max-w-2xl">
        <span>A modern starter using feature-based architecture.</span>

        <br />

        <span>Fast, modular, and obsessively clean.</span>
      </p>

      <div className="flex items-center space-x-6 mb-10">
        <img src="/svg/vite.svg" alt="Vite" className="h-10 w-10" />
        <img src="/svg/react.svg" alt="React" className="h-10 w-10" />
        <img
          src="/svg/ReactQuery.svg"
          alt="React Query"
          className="h-10 w-10"
        />
        <img
          src="/svg/ReactRouter.svg"
          alt="React Router"
          className="h-10 w-10"
        />
        <img
          src="/svg/tailwindcss.svg"
          alt="Tailwindcss"
          className="h-10 w-10"
        />
        <IconBrandIntentui className="w-10 h-10" />
      </div>
    </>
  );
};

export default Hero;
