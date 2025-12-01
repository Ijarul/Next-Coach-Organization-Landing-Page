import React from "react";
import izzu from "../assets/IZZU PP.jpeg"

const teamMembers = [
  {
    name: "Ravi Kumar Sah",
    role: "Founder",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    desc: "Vision & Strategy",
  },
  {
    name: "Alexey Novik",
    role: "Board of Director",
    image: "https://randomuser.me/api/portraits/men/31.jpg",
    desc: "Execution & Coordination",
  },
  {
    name: "Sumina Shrestha",
    role: "UI/UX Designer",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    desc: "Design & Experience",
  },
  {
    name: "Nishan Thapa",
    role: "Front-End Developer",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    desc: "Interface Development",
  },
  {
    name: "Deepak Gupta",
    role: "Back-End Developer",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    desc: "Server & Database Management",
  },
  {
    name: "Aaryan K.C.",
    role: "Back-End Developer",
    image: "https://randomuser.me/api/portraits/men/31.jpg",
    desc: "Server & Database Management",
  },
  {
    name: "Ijarul Haque Ansari",
    role: "Front-End Developer",
    image: izzu,
    desc: "Interface Development",
  },
  {
    name: "Niraj Nath",
    role: "Front-End Developer",
    image: "https://randomuser.me/api/portraits/men/31.jpg",
    desc: "Interface Development",
  },
  {
    name: "Sunischit ",
    role: "Front-End Developer",
    image: "https://randomuser.me/api/portraits/men/31.jpg",
    desc: "Interface Development",
  },
  {
    name: "Ashutosh Poudel",
    role: "Back-End Developer",
    image: "https://randomuser.me/api/portraits/men/31.jpg",
    desc: "Server & Database Management",
  },
  {
    name: "Kapil Parajuli",
    role: "Back-End Developer",
    image: "https://randomuser.me/api/portraits/men/31.jpg",
    desc: "Server & Database Management",
  },
  {
    name: "Binita Chaudhary",
    role: "Dev-Ops",
    image: "https://randomuser.me/api/portraits/men/31.jpg",
    desc: "Development and Operation",
  },
  {
    name: "Bajra Beings",
    role: "Dev-Ops",
    image: "https://randomuser.me/api/portraits/men/31.jpg",
    desc: "Development and Operation",
  },
    {
    name: "Biswanath Baral",
    role: "Dev-Ops",
    image: "https://randomuser.me/api/portraits/men/31.jpg",
    desc: "Development and Operation",
  },
  {
    name: "Sushant",
    role: "Dev-Ops",
    image: "https://randomuser.me/api/portraits/men/31.jpg",
    desc: "Development and Operation",
  },
  {
    name: "Prashant Shrestha",
    role: "Dev-Ops",
    image: "https://randomuser.me/api/portraits/men/31.jpg",
    desc: "Development and Operation",
  },
];

const TeamsSection: React.FC = () => {
  return (
    <section className="py-12 pb-16 bg-[#e9f1f8]">
      {/* Heading */}
      <div className="text-center mb-14">
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">
          Meet Our <span className="text-sky-600">Teams</span>
        </h2>
      </div>

      {/* Team Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6 cursor-pointer">
        {teamMembers.map((member, idx) => (
          <div
            key={idx}
            className="bg-white p-10 text-center shadow-sm border-2 border-sky-100 rounded-2xl
                     hover:shadow-lg hover:border-sky-400 hover:border-2 transform hover:scale-[1.05] 
                     transition duration-300 ease-in-out"
          >
            {/* Profile Image */}
            <div className="flex justify-center mb-6">
              <img
                src={member.image}
                alt={member.name}
                className="w-24 h-24 rounded-full border-2 border-sky-500 object-cover"
              />
            </div>

            {/* Name */}
            <h3 className="text-xl font-bold text-gray-900 mb-0.5">{member.name}</h3>

            {/* Role */}
            <p className="text-sky-600 font-semibold mb-1">{member.role}</p>

            {/* Description */}
            <p className="text-gray-500 font-medium text-[15px]">{member.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TeamsSection;
