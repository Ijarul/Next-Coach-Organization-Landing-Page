import React from "react";
import { Clock, Brain, Share2, Cpu, DoorOpen, Group } from "lucide-react";

const cards = [
  {
    icon: <Clock size={26} className="text-pink-500" />,
    title: "Learner-First",
    desc: "We prioritize our learners’ growth in every decision.",
  },
  {
    icon: <Cpu size={26} className="text-pink-500" />,
    title: "Innovation",
    desc: "We adapt and innovate to meet ever-changing learning needs.",
  },
  {
    icon: <Share2 size={26} className="text-pink-500" />,
    title: "Collaboration",
    desc: "We thrive together — mentors, learners, and organizations.",
  },
  {
    icon: <DoorOpen size={26} className="text-pink-500" />,
    title: "Transparency",
    desc: "We believe in open, honest, and fair learning experiences.",
  },
  {
    icon: <Brain size={26} className="text-pink-500" />,
    title: "Impact",
    desc: "We measure success by the transformation we create.",
  },
  {
    icon: <Group size={26} className="text-pink-500" />,
    title: "Community",
    desc: "We foster belonging and mutual support across our ecosystem.",
  },
];

const CoreValue: React.FC = () => (
  <section className="py-16 bg-[#fbfafa]">
    <div className="text-center mb-14">
      <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">
        Our <span className="text-pink-500">Core Values</span>
      </h2>
    </div>

    {/* 3 x 2 layout like screenshot */}
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-6 cursor-pointer">
      {cards.map((card, index) => (
        <div
          key={index}
          className="bg-white p-8 shadow-sm border-2 border-pink-100 rounded-2xl
                     hover:shadow-lg hover:border-pink-400 hover:border-2 transform hover:scale-[1.05] 
                     transition duration-300 ease-in-out"
        >
          {/* Icon Box */}
          <div className="bg-pink-100 p-3 rounded-xl inline-flex mb-4">
            {card.icon}
          </div>

          {/* Title */}
          <h3 className="text-lg font-bold text-gray-700">
            {card.title}
          </h3>

          {/* Description — tightened vertical spacing */}
          <p className="text-gray-500 text-base font-semibold leading-relaxed">
            {card.desc}
          </p>
        </div>
      ))}
    </div>
  </section>
);

export default CoreValue;
