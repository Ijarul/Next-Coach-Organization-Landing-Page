import React from "react";
import LiveEvents from "../../../assets/org 1.svg";
import Consultation from "../../../assets/org 4.svg";
import Community from "../../../assets/org 2.svg";
import Alumni from "../../../assets/org 3.svg";

const opportunities = [
  {
    title: "White-label Solutions",
    color: "text-sky-600",
    bulletsColor: "text-pink-500",
    buttonColor: "bg-sky-600 hover:bg-sky-500",
    buttonText: "Get Started",
    desc: `Offer Next Coach programs under your institution’s brand with customized learning paths and branded certificates.`,
    bullets: [
      "Deliver world-class learning under your own brand identity.",
      "Customize course frameworks, certificates, and learning portals.",
      "Integrate seamlessly with your institution’s existing systems.",
    ],
    image: LiveEvents,
  },
  {
    title: "Faculty Upskilling",
    color: "text-pink-600",
    bulletsColor: "text-sky-600",
    buttonColor: "bg-pink-600 hover:bg-pink-500",
    buttonText: "View Programmes",
    desc: `Provide professional development opportunities for your faculty through industry-expert-led workshops and training.`,
    bullets: [
      "Empower faculty with modern teaching and digital learning tools.",
      "Participate in expert-led workshops and masterclasses.",
      "Stay updated with the latest tech and pedagogy trends.",
    ],
    image: Consultation,
  },
  {
    title: "Student Placement Support",
    color: "text-sky-600",
    bulletsColor: "text-pink-500",
    buttonColor: "bg-sky-600 hover:bg-sky-500",
    buttonText: "Explore",
    desc: `Access our recruitment network and placement assistance to help your graduates secure top tech positions.`,
    bullets: [
      "Connect students with top companies and career opportunities.",
      "Access resume-building, mock interviews, and counseling services.",
      "Bridge the gap between education and employment through partnerships.",
    ],
    image: Community,
  },
  {
    title: "Alumni Network Access",
    color: "text-pink-600",
    bulletsColor: "text-sky-600",
    buttonColor: "bg-pink-600 hover:bg-pink-500",
    buttonText: "Join Network",
    desc: `Connect your students with our global alumni community for networking, mentorship, and career opportunities.`,
    bullets: [
      "Connect alumni and students for mentoring and networking.",
      "Host alumni events and build a strong professional community.",
      "Encourage continuous learning and collaboration post-graduation.",
    ],
    image: Alumni,
  },
];

const MentoringOpportunities: React.FC = () => (
  <section id="opportunities" className="py-12 bg-[#edf1f6] pb-16">
    <div className="text-center mb-14">
      <h2 className="text-4xl font-extrabold text-gray-900">
        Partnership <span className="text-pink-600">Opportunities</span>
      </h2>
      <p className="text-gray-600 text-lg mt-1">
        Flexible partnership models designed to meet your institution’s unique needs
      </p>
    </div>

    <div className="max-w-7xl mx-auto flex flex-col gap-12 md:gap-16 lg:gap-20 px-4 sm:px-6 lg:px-8">
      {opportunities.map((item, index) => (
        <div
          key={index}
          className={`flex flex-col lg:flex-row items-stretch justify-between gap-8 md:gap-12 lg:gap-20 ${index % 2 !== 0 ? "lg:flex-row-reverse" : ""
            }`}
        >
          {/* Text Section */}
          <div className="flex-1 flex flex-col h-full">

            {/* Text content grows to fill available space */}
            <div className="flex-1 space-y-3">
              <h3 className={`text-2xl md:text-[1.7rem] font-bold ${item.color}`}>
                {item.title}
              </h3>

              <p className="text-gray-900 text-base font-medium leading-snug">
                {item.desc}
              </p>

              <ul className="mt-2 space-y-1">
                {item.bullets.map((point, i) => (
                  <li key={i} className="flex items-start text-gray-600">
                    <span className={`${item.bulletsColor} text-3xl -mt-1.5 mr-2`}>
                      •
                    </span>
                    <span className="text-[15px] leading-snug">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Button ALWAYS at bottom */}
            <button
              onClick={() => window.open("https://web-frontend-peach.vercel.app/", "_blank")}
              className={`${item.buttonColor} text-white px-5 py-2 rounded-lg cursor-pointer font-medium transition duration-300 w-fit mt-6 md:mt-10`}
            >
              {item.buttonText}
            </button>
          </div>


          {/* Image Section */}
          <div
            className={`flex-1 lg:max-w-[520px] flex justify-center items-center ${index % 2 === 0 ? "lg:-ml-8 xl:-ml-14" : "lg:-mr-8 xl:-mr-14"
              }`}
          >
            <img
              src={item.image}
              alt={item.title}
              className="rounded-xl object-cover w-full max-w-[520px] h-auto md:h-[280px] transition-all duration-300"
            />
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default MentoringOpportunities;
