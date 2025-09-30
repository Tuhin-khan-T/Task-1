import React from "react";
import { GoArrowRight } from "react-icons/go";

const Tuch = () => {
  return (
    <section className="flex justify-center items-center py-16 px-4 bg-[#FFFFFF]">
      <div className="bg-[#0058FF] text-center text-white rounded-2xl max-w-[1360px] w-full px-6 py-20">
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>

        {/* Description */}
        <p className="text-sm md:text-base mb-8 leading-relaxed max-w-[1000px] mx-auto">
          Contact us now to enquire our plumbing services, whether you have a
          commercial project that requires support, or a domestic plumbing task
          that needs the attention of a trusted professional.
        </p>

        {/* Button */}
        <a
          href="#"
          className="inline-flex items-center lg:w-[320px] md:w-[320px] sm:[200px] bg-white text-[#0058FF] font-semibold px-6 py-4 lg:text-[16px] md:text-[16px] sm:text-[10px] rounded-md shadow hover:bg-gray-100 transition"
        >
          Book a Professional Plumber
          <span className="ml-2"><GoArrowRight className="w-8 h-8"/></span>
        </a>
      </div>
    </section>
  );
};

export default Tuch;
