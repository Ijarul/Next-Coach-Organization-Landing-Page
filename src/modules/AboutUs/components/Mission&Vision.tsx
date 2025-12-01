import React from "react";

const MissionVision: React.FC = () => {
  return (
    <section
      id="mission-vision"
      className="w-full py-12 pb-16 px-6 flex justify-center bg-[#fbfbfe]"
    >
      <div className="max-w-7xl w-full text-center">
        
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-12">
          Our{" "}
          <span className="text-pink-600">
            Mission
          </span>{" "}
          &{" "}
          <span className="text-sky-600">
            Vision
          </span>
        </h2>

        {/* Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 px-20">
          
          {/* Mission Card */}
          <div className="p-8 border-2 border-pink-100 rounded-2xl
                     hover:shadow-lg hover:border-pink-400 hover:border-2 transform hover:scale-[1.05] 
                     transition duration-300 ease-in-out bg-white shadow-sm"
           
          >
            <h3 className="text-2xl font-semibold text-pink-600 mb-4">
              Mission
            </h3>

            <p className="text-gray-500 leading-relaxed text-lg">
              Our mission is to democratize mentorship by connecting learners,
              mentors, and organizations in an ecosystem that promotes
              continuous growth, collaboration, and real-world learning.
            </p>

            <p className="text-gray-500 leading-relaxed text-lg mt-2">
              We aim to empower individuals by giving them access to
              personalized guidance and resources that fuel professional
              development and lifelong learning.
            </p>
          </div>

          {/* Vision Card */}
          <div className="p-8 border-2 border-sky-100 rounded-2xl
                     hover:shadow-lg hover:border-sky-400 hover:border-2 transform hover:scale-[1.05] 
                     transition duration-300 ease-in-out bg-white shadow-sm"
          >
            <h3 className="text-2xl font-semibold text-sky-600 mb-4">
              Vision
            </h3>

            <p className="text-gray-500 leading-relaxed text-lg">
              To redefine modern education by creating a global mentorship
              network where knowledge flows freely and every learner has the
              opportunity to thrive.
            </p>

            <p className="text-gray-500 leading-relaxed text-lg mt-2">
              Our vision is to build a future where learning is not limited
              by boundaries — fostering a world of shared wisdom, inclusivity,
              and purpose-driven progress.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default MissionVision;
