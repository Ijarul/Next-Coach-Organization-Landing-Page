import React from "react";
import {
  Users,
  BookOpen,
  Briefcase,
  BadgeCheck,
  TrendingUp,
  Globe2
} from "lucide-react";

const cards = [
  {
    icon: <Users size={26} className="text-pink-500" />,
    title: "Live Mentorship Programs",
    desc: "Connect your students with industry professionals for personalized guidance and real-time learning experiences.",
  },
  {
    icon: <BookOpen size={26} className="text-pink-500" />,
    title: "Curriculum Integration",
    desc: "Seamlessly integrate our project-based learning modules into your existing coursework and academic programs.",
  },
  {
    icon: <Briefcase size={26} className="text-pink-500" />,
    title: "Direct Job Pipelines",
    desc: "Access our network of hiring partners to create direct pathways from classroom to career for your graduates.",
  },
  {
    icon: <BadgeCheck size={26} className="text-pink-500" />,
    title: "Industry Certifications",
    desc: "Students earn recognized certifications that validate their skills and boost their employability in tech markets.",
  },
  {
    icon: <TrendingUp size={26} className="text-pink-500" />,
    title: "Enhanced Placement Rates",
    desc: "Increase student success with real-world training aligned with industry expectations.",
  },
  {
    icon: <Globe2 size={26} className="text-pink-500" />,
    title: "Global Learning Network",
    desc: "Join a worldwide community of educational institutions committed to excellence in technology education.",
  },
];

const WhyMentorSection: React.FC = () => (
  <section id="why-us" className="py-16 bg-[#fbfafa]">
    <div className="text-center mb-14">
      <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">
        Why Partner With <span className="text-pink-500">Next Coach</span>?
      </h2>
      <p className="text-gray-600 text-lg mt-3">
        Empower your institution with industry-ready programs, expert mentorship, and real career outcomes.
      </p>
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

export default WhyMentorSection;
