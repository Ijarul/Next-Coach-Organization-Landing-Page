import React from "react";
import { Link } from "react-scroll";

const Growth: React.FC = () => {
  return (
    <section
      id="aboutus"
      className="w-full  flex items-center justify-center py-[150px] px-6"
      style={{
        background:
          "linear-gradient(90deg, rgba(255, 235, 242, 1) 0%, rgba(252,241,246,1) 15%, rgba(255,255,255,1) 50%, rgba(242,249,255,1) 100%)",
      }}
    >
      <div className="max-w-5xl w-full text-center flex flex-col items-center justify-center">
        
        {/* Main Heading */}
        <h1
          className="mx-auto font-extrabold leading-tight text-gray-900"
          style={{ fontSize: "3.25rem", lineHeight: 1, maxWidth: 1100 }}
        >
          <div className="md:text-[84px] text-[48px] md:leading-[0.95] leading-[1.02]">
            Empowering <span className="text-sky-600">Growth</span>
          </div>
          <div className="md:text-[84px] text-[48px] md:leading-[0.95] leading-[1.02]">
            <span>Through</span>{" "}
            <span className="text-pink-600">Mentorship</span>
          </div>
        </h1>

        {/* Subtext */}
        <p className="mx-auto max-w-2xl text-gray-500 text-lg md:text-xl mt-6 mb-10">
          At Next Coach, we bridge the gap between mentors, students, and
          organizations — enabling skill growth, connection, and
          real- <p>world learning.</p>
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <button
            type="button"
            className="inline-flex items-center justify-center px-8 py-3 rounded-full cursor-pointer text-white font-semibold shadow-lg transform transition-all duration-300
             hover:shadow-xl active:scale-95"
            style={{
              background:
                "linear-gradient(90deg, #f6339a 0%, #ec4899 50%, #db2777 100%)",
              boxShadow: "0 8px 20px rgba(230,64,133,0.18)",
              transition: "background 0.3s ease",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background =
                "linear-gradient(90deg, #f84da5 0%, #ee5ca2 50%, #e13b84 100%)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background =
                "linear-gradient(90deg, #f6339a 0%, #ec4899 50%, #db2777 100%)";
            }}
            onClick={() =>
              window.open(
                "https://web-frontend-peach.vercel.app",
                "_blank"
              )
            }
          >
            Join Our Mission
          </button>

          <Link to="why-mentor" smooth duration={600} offset={-70}>
            {/* <button
              type="button"
              className="inline-flex items-center justify-center px-8 py-3 rounded-full font-semibold border-2 transition-all duration-200
               border-[#0084D1] text-[#0084D1] hover:bg-[#0084D1] hover:text-white cursor-pointer active:scale-95"
            >
              Learn More
            </button> */}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Growth;
