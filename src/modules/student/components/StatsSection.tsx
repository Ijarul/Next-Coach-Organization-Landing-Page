import React from "react";
import { Users, Building2, Star, Calendar, Globe,GraduationCap } from "lucide-react";

const stats = [
  { icon: <GraduationCap size={24} />, label: "Total Mentee", value: "10,000+" },
  { icon: <Users size={24} />, label: "Total Mentor", value: "10,000+" },
  { icon: <Building2 size={24} />, label: "Collaborating Organizations", value: "10,000+" },
  { icon: <Calendar size={24} />, label: "Total Events", value: "10,000+" },
  { icon: <Star size={24} />, label: "Overall Ratings", value: "10,000+" },
  { icon: <Globe size={24} />, label: "Worldwide Presence", value: "10,000+" },
];

const StatsSection: React.FC = () => (
  <section className="bg-[#F8FBFF] py-12" id="stats">
    <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
      {stats.map((item, index) => (
        <div key={index} className="flex flex-col items-center">
          {/* Circle around icon */}
          <div className="flex items-center justify-center w-14 h-14 rounded-full bg-blue-100 text-sky-600 mb-2">
            {item.icon}
          </div>

          {/* Value */}
          <p className="text-xl font-bold text-sky-700 ml-2">{item.value}</p>

          {/* Label */}
          <p className="text-sm text-gray-500 leading-snug max-w-[130px] wrap-break-word">
            {item.label}
          </p>
        </div>
      ))}
    </div>
  </section>
);

export default StatsSection;
