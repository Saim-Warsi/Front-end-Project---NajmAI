import React from "react";

const HeaderSection = () => {
  return (
    <div className="w-[85%] h-[60vh] rounded-2xl py-20 md:py-10  lg:py-10 px-10 md:px-20 mx-auto m-10 text-white googleSans bg-[url('/portal.png')] bg-no-repeat bg-right ">
      <h2 className="font-extrabold text-5xl md:text-7xl max-w-[90%] md:max-w-[70%]">
        Your AI powered{" "}
        <span className="text-purple-500 italicPlayfair font-semibold">
          Design
        </span>{" "}
        assistant
      </h2>
      <p className="text-gray-300 text-xs md:text-lg leading-tight mt-5 max-w-[90%] md:max-w-[70%] hidden sm:flex md:hidden lg:flex">
        Unlock your creative potential. Seamlessly generate, customize, and
        perfect your designs with cutting-edge AI technology.
      </p>
      <div className="flex gap-x-5 mt-4">
        <button className="py-3 px-5 bg-purple-700 rounded-lg relative overflow-hidden group transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/50">
          <span className="relative z-10">Get Started</span>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"></div>
        </button>{" "}
        <button className="py-3 px-5 bg-white/20 rounded-lg  hidden md:flex">
          More Templates
        </button>
      </div>
    </div>
  );
};

export default HeaderSection;
