import React from "react";
import { TiHeartOutline } from "react-icons/ti";

const HeroSection: React.FC = () => {
  return (
    <section
      id="hero"
      className="w-full flex items-center justify-center py-20 px-6"
      style={{
        // subtle left-pink to right-blue gradient like the screenshot
        background: "linear-gradient(90deg, rgba(255, 235, 242, 1) 0%, rgba(252,241,246,1) 15%, rgba(255,255,255,1) 50%, rgba(242,249,255,1) 100%)",
      }}
    >
      <div className="max-w-6xl w-full text-center">
        {/* small pill badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 bg-pink-50 text-pink-500 px-5 py-2 rounded-full shadow-sm">
            <TiHeartOutline className="w-5 h-5 text-pink-500" />
            <span className="text-sm font-semibold">Institutional Partnerships</span>
          </div>
        </div>

        {/* Big headline */}
        <h1
          className="mx-auto font-extrabold leading-tight text-gray-900 "
          style={{ fontSize: "3.25rem", lineHeight: 1, maxWidth: 1200 }}
        >
          <div className="md:text-[84px] text-[48px] md:leading-[0.95] leading-[1.02]">
            Empower Your Students
          </div>
          <div className="md:text-[84px] text-[48px] md:leading-[0.95] leading-[1.02]">
            with{" "}
            <span className="text-sky-600">Mentor-Led, </span>
            <span className="text-pink-600">Project-</span>
          </div>
          <div className="md:text-[84px] text-[48px] md:leading-[0.95] leading-[1.02]">
            <span className="text-pink-600 mr-4">Based</span>
            <span >Tech Learning</span>
            {/* <span className="text-sky-600">Mentor</span> */}
          </div>
        </h1>

        {/* Subtext */}
        <p className="mx-auto max-w-2xl text-gray-500 text-lg md:text-xl mt-6 mb-10">
          Partner with Next Coach to transform your institution's tech
          <p>education with real-world mentorship, hands-on projects, and </p>
          <p>quaranteed career outcomes.</p>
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
            onClick={() => {
              const section = document.getElementById("contact-us");
              if (section) {
                const offset = window.innerHeight * 0.10; // 10% from top
                const top =
                  section.getBoundingClientRect().top + window.scrollY - offset;

                window.scrollTo({
                  top,
                  behavior: "smooth",
                });
              }
            }}
          >
            Request a Demo
          </button>


          {/* <Link to="why-mentor" smooth duration={600} offset={-70}>
            <button
              type="button"
              className="inline-flex items-center justify-center px-8 py-3 rounded-full font-semibold border-2 transition-all duration-200
             border-[#0084D1] text-[#0084D1] hover:bg-[#0084D1] hover:text-white cursor-pointer active:scale-95"
              onClick={() => window.open("https://web-frontend-peach.vercel.app", "_blank")}>
              Explore Live Events
            </button>
          </Link> */}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
