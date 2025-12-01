import React from "react";
import { CheckCircle, Grid ,FileCheck , ArrowRight } from "lucide-react";

const steps = [
  {
    icon: <FileCheck  size={28} className="text-white" />,
    bg: "bg-sky-600",
    step: "Step 1",
    title: "Connect",
    desc: "Schedule a consultation to discuss your institution's needs, gaols, and how Nect Coach can support your students",
  },
  {
    icon: <CheckCircle size={28} className="text-white" />,
    bg: "bg-pink-600",
    step: "Step 2",
    title: "Integrate",
    desc: "We work with your team to seamlessly integrate our mentorship programs into your curriculum and schedule.",
  },
  // {
  //   icon: <FileCheck  size={28} className="text-white" />,
  //   bg: "bg-pink-600",
  //   step: "Step 3",
  //   title: "Enroll",
  //   desc: "Choose your bootcamp sign up in minutes. No experience required!",
  // },
  {
    icon: <Grid size={28} className="text-white" />,
    bg: "bg-sky-600",
    step: "Step 3",
    title: "Measure Outcomes",
    desc: "Track student progress, angagement, and career outcomes through out comprehensive analytics dashboard.",
  },
  // {
  //   icon: <ChartNoAxesCombined size={28} className="text-white" />,
  //   bg: "bg-pink-600",
  //   step: "Step 5",
  //   title: "Earn & Grow",
  //   desc: "Earn rewards for solving daily challenges, completing webinars, and live classes.",
  // },
];

const HowItWorksSection: React.FC = () => (
  <section id="how-it-works" className="py-12 pb-16 bg-white">
    <div className="text-center mb-14">
      <h2 className="text-4xl font-extrabold text-gray-900">
        How <span className="text-sky-600">Partnerships</span> works
      </h2>
      <p className="text-gray-600 text-lg mt-1">
        Start your mentoring journey in four steps.
      </p>
    </div>

    <div className="flex flex-col lg:flex-row justify-center items-start lg:items-center gap-16 px-6 max-w-5xl mx-auto text-center">
      {steps.map((step, index) => (
        <div key={index} className="flex flex-col items-center relative">
          {/* Equal icon box for perfect alignment */}
          <div
            className={`${step.bg} w-16 h-16 flex items-center justify-center rounded-xl mb-3`}
          >
            {step.icon}
          </div>

          <p className="text-sm font-medium text-gray-500 mb-1">{step.step}</p>
          <h3 className="text-lg font-semibold text-gray-900 ">{step.title}</h3>
          <p className="text-gray-500 text-sm ">{step.desc}</p>

          {/* Arrow between steps (except last) */}
          {index < steps.length - 1 && (
            <div className="hidden lg:block absolute top-8 -right-8">
              <ArrowRight size={22} className="text-pink-500" />
            </div>
          )}
        </div>
      ))}
    </div>
  </section>
);

export default HowItWorksSection;
