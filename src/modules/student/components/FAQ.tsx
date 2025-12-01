import React, { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

const faqs = [
  {
    question: "Are custom programs available for our institution?",
    answer:
      "Yes! Next Coach designs fully customizable learning programs tailored to your institution’s goals, curriculum, and learners’ needs. We collaborate with your faculty to align the content and delivery for maximum impact.",
  },
  {
    question: "How long does the partnership setup take?",
    answer:
      "The setup typically takes 2–4 weeks, depending on the scope and level of customization required. Our onboarding team works closely with your institution to ensure a smooth and efficient process.",
  },
  {
    question: "What kind of support do you provide to faculty?",
    answer:
      "We provide end-to-end support including training sessions, teaching resources, co-teaching assistance, and continuous mentoring for faculty. Our team also helps integrate our platform tools into your existing teaching workflow.",
  },
  {
    question: "Can we track student progress and outcomes?",
    answer:
      "Absolutely. Institutions gain access to a dedicated dashboard where they can monitor student attendance, engagement, performance metrics, and learning outcomes in real time.",
  },
  {
    question: "What is the pricing model for institutional partnerships?",
    answer:
      "Our pricing is flexible and depends on factors such as program size, duration, and level of customization. We offer subscription-based and per-student pricing models to suit different institutional needs.",
  },
  {
    question: "Do you offer trial programs before full partnership?",
    answer:
      "Yes, we do. Institutions can start with a pilot or trial program to experience the platform’s features, student engagement, and outcomes before committing to a full partnership.",
  },
];


const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-12 pb-16 bg-[#f5f7f9]">
      <div className="max-w-5xl mx-auto px-6 text-center">

        {/* Title */}
        <h2 className="text-4xl font-extrabold text-gray-900">
          Frequently Asked <span className="text-pink-600">Questions</span>
        </h2>
        <p className="text-gray-500 text-lg mt-1">
          Everything you need to know about Next Coach
        </p>

        {/* FAQ List */}
        <div className="mt-10 space-y-5">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="border-2 border-sky-50 rounded-xl p-5 shadow-sm cursor-pointer transition-all"
                onClick={() => toggleFAQ(index)}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {faq.question}
                  </h3>

                  {/* Arrow */}
                  <FiChevronDown
                    className={`text-gray-600 text-2xl transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0"
                      }`}
                  />
                </div>

                {/* Answer */}
                <div
                  className={`transition-all duration-300 overflow-hidden ${isOpen ? "max-h-40 mt-1" : "max-h-0"
                    }`}
                >
                  <p className="text-gray-500 text-left">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FAQ;
