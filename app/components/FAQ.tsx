"use client";

import { useState } from "react";
import { FiChevronUp } from "react-icons/fi"; 

const faqs = [
  {
    question: "Do plumbers deal with heating?",
    answer:
      "Some of our local plumbers are also gas registered and experienced working on heating systems, bathrooms and kitchens.",
  },
  {
    question: "Do you charge a call out fee?",
    answer:
      "This depends on the service and location. Please contact us for details.",
  },
  {
    question: "How quickly can your company send out an engineer?",
    answer:
      "We aim to send out an engineer as quickly as possible, often on the same day depending on availability.",
  },
  {
    question: "What should I do if I get a water leak?",
    answer:
      "Turn off the main water supply immediately and contact us so we can assist you.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen flex items-center justify-center  bg-white px-4">
      <div className="max-w-2xl w-full">
        <h2 className="text-[24px]  md:text-[32px] lg:text-[48px] font-bold text-center lg:mb-[80px] md:mb-[40px] mb-[32px] text-[#1B1743]">
          Frequently asked questions
        </h2>
        <div className="space-y-4 ">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border-b lg:w-[920px] border-gray-300 pb-2 cursor-pointer"
              onClick={() => toggleFAQ(index)}
            >
              <div className="flex justify-between items-center py-4 px-2 lg:w-[920px] rounded-md transition-all duration-300">
                <h3 className="text-[20px]  lg:mr-4 text-[#1B1743] md:text-[20px] lg:text-[28px] font-bold">
                  {faq.question}
                </h3>
                {/* caret/arrow icon */}
                <FiChevronUp
                  className={`text-[#AAB6B5] w-[24px] h-[24px]         
                               md:w-[32px] md:h-[32px]     
                               lg:w-[32px] lg:h-[32px]    
                               min-w-[24px] min-h-[24px]  flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "rotate-0" : "rotate-180"
                  }`}
                />
              </div>
              {openIndex === index && (
                <p className="mt-2 mb-[24px] text-[#2A2F32] text-[14px] md:text-[14px] lg:text-[18px]  px-2 lg:leading-[30px] md:leading-[22px] leading-[20px]">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
