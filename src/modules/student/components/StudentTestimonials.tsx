import React, { useEffect, useState } from "react";

const mentors = [
  {
    name: "Rajesh Kumar",
    role: "Senior Software Engineer & Mentor",
    subject: "Teaching Cloud Computing & DevOps",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    quote:
      "Next Coach is bridging the gap between mentors and aspiring professionals. I love sharing my experience here!",
    rating: 5,
  },
  {
    name: "Aisha Rai",
    role: "Digital Marketer & Mentor",
    subject: "Teaching Digital Marketing and Analytics",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    quote:
      "The mentorship experience here is rewarding and mind-blowing. The community is active and very supportive!",
    rating: 5,
  },
  {
    name: "Sarah Lim",
    role: "Product Designer & Mentor",
    subject: "Teaching UI/UX Design & Graphic Tools",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    quote:
      "Being a mentor at Next Coach has been an inspiring journey. The platform makes it easy to connect and guide learners effectively.",
    rating: 5,
  },
  {
    name: "John David",
    role: "Full Stack Developer & Mentor",
    subject: "Teaching MERN Stack & APIs",
    image: "https://randomuser.me/api/portraits/men/51.jpg",
    quote:
      "Mentoring here helped me grow as a developer and a teacher. It’s fulfilling to help learners overcome coding challenges.",
    rating: 5,
  },
  {
    name: "Meera Shah",
    role: "Data Scientist & Mentor",
    subject: "Teaching Machine Learning & AI Teaching Machine Learning & AI Teaching Machine Learning & AI",
    image: "https://randomuser.me/api/portraits/women/29.jpg",
    quote:
      "I love mentoring here — the learners are enthusiastic, and the platform gives mentors all the right tools to make an impact.",
    rating: 5,
  },
];

/* Simple SVG star component */
const Star: React.FC = () => (
  <svg
    className="w-5 h-5 mx-0.5"
    viewBox="0 0 24 24"
    fill="#f59e0b"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.868 1.48 8.291L12 18.896l-7.416 4.569 1.48-8.291L0 9.306l8.332-1.151z" />
  </svg>
);

const MentorTestimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [fade, setFade] = useState(true);

  // Autoplay with fade transition
  useEffect(() => {
    const id = setInterval(() => {
      setFade(false); // fade out
      setTimeout(() => {
        setActiveIndex((p) => (p + 1) % mentors.length);
        setFade(true); // fade in
      }, 200);
    }, 4500);

    return () => clearInterval(id);
  }, []);

  const total = mentors.length;
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  const getLeftFor = (index: number) => {
    if (index === activeIndex) return "50%";
    if (index === prevIndex) return "-15%";
    if (index === nextIndex) return "110%";
    return index < activeIndex ? "-30%" : "120%";
  };

  const getStyleFor = (index: number) => {
    const base = {
      left: getLeftFor(index),
      transform: "translateX(-50%)",
    };
    if (index === activeIndex) return { ...base, width: "500px" };
    return { ...base, width: "400px" };
  };

  const getCardClasses = (index: number) => {
    if (index === activeIndex) return "z-30 scale-100 opacity-100 blur-0";
    if (index === prevIndex || index === nextIndex)
      return "z-20 scale-90 opacity-60 blur-[2px]";
    return "z-0 scale-75 opacity-0 blur-sm";
  };

  return (
    <section id="testimonials" className="py-12 pb-16  bg-[#f3f5f5]  text-center relative">
      <h2 className="text-4xl font-extrabold text-gray-900 mb-6">
        What Our <span className="text-sky-600">Partners Say</span>
      </h2>

      <div className="relative w-full flex justify-center items-center" style={{ minHeight: 420 }}>
        <div className="relative w-full max-w-2xl h-full">
          {mentors.map((mentor, idx) => (
            <div
              key={mentor.name + idx}
              className={`absolute top-1/2 -translate-y-1/2 transition-all duration-700 ease-in-out ${getCardClasses(
                idx
              )}`}
              style={getStyleFor(idx)}
            >
              <div
                className="bg-white border border-sky-100 rounded-2xl shadow-lg px-8 py-8 mx-auto"
                style={{ boxSizing: "border-box" }}
              >
                <img
                  src={mentor.image}
                  alt={mentor.name}
                  className="w-20 h-20 rounded-full border-2 border-sky-500 mb-6 mx-auto object-cover"
                />
                <p
                  className={`text-gray-600 italic mx-auto w-96 px-8 leading-snug mb-5 transition-opacity duration-500 ease-in-out ${
                    fade ? "opacity-100" : "opacity-0"
                  } ${idx === activeIndex ? "max-w-xl text-[17px]" : "max-w-md text-[15px]"}`}
                >
                  “{mentor.quote}”
                </p>
                <div className="flex justify-center mb-1">
                  {Array.from({ length: mentor.rating }).map((_, s) => (
                    <Star key={s} />
                  ))}
                </div>
                <h4 className="text-lg font-bold text-gray-900">{mentor.name}</h4>
                <p className="text-gray-600 text-sm">{mentor.role}</p>
                <p className="text-sky-600 font-medium text-sm mt-1">
                  {mentor.subject}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dots navigation */}
      <div className="flex justify-center mt-10 space-x-2">
        {mentors.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setFade(false);
              setTimeout(() => {
                setActiveIndex(i);
                setFade(true);
              }, 200);
            }}
            className={`h-2 w-8 rounded-full transition-all duration-300 cursor-pointer ${
              i === activeIndex ? "bg-sky-600 w-10" : "bg-gray-300"
            }`}
            aria-label={`Go to testimonial ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default MentorTestimonials;
