import { useState } from "react";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

const mentors = [
    {
        id: 1,
        name: "Alexey Novik",
        role: "Senior UI/UX Designer",
        experience: "8+ Years of Experience",
        expertise: "Product Design, Interaction Design, User Research",
        image: "https://randomuser.me/api/portraits/men/11.jpg",
        rating: 5,
    },
    {
        id: 2,
        name: "Ravi Sharma",
        role: "Full Stack Developer",
        experience: "6+ Years of Experience",
        expertise: "React, Node.js, Cloud Architecture, DevOps",
        image: "https://randomuser.me/api/portraits/men/34.jpg",
        rating: 4.5,
    },
    {
        id: 3,
        name: "Priya Khadka",
        role: "Digital Marketing Specialist",
        experience: "5+ Years of Experience",
        expertise: "SEO, SEM, Branding, Content Strategy",
        image: "https://randomuser.me/api/portraits/women/45.jpg",
        rating: 5,
    },

    {
        id: 4,
        name: "Sujan Lama",
        role: "Data Scientist",
        experience: "7+ Years Experience",
        expertise: "Machine Learning, AI, Python",
        image: "https://randomuser.me/api/portraits/men/55.jpg",
        rating: 5,
    },
    {
        id: 5,
        name: "Sneha Gurung",
        role: "Business Analyst",
        experience: "5+ Years Experience",
        expertise: "Requirement Analysis, Strategy, Consulting",
        image: "https://randomuser.me/api/portraits/women/60.jpg",
        rating: 4.5,
    },
    {
        id: 6,
        name: "Anish Thapa",
        role: "Cybersecurity Expert",
        experience: "6+ Years Experience",
        expertise: "Network Security, Ethical Hacking",
        image: "https://randomuser.me/api/portraits/men/28.jpg",
        rating: 4.5,
    },
    {
        id: 7,
        name: "Elina Shrestha",
        role: "Content Creator",
        experience: "4+ Years Experience",
        expertise: "Branding, Storytelling, Social Media",
        image: "https://randomuser.me/api/portraits/women/32.jpg",
        rating: 5,
    },
    {
        id: 8,
        name: "Karan Chhetri",
        role: "Cloud Engineer",
        experience: "6+ Years Experience",
        expertise: "AWS, Azure, DevOps",
        image: "https://randomuser.me/api/portraits/men/72.jpg",
        rating: 4.5,
    },
    {
        id: 9,
        name: "Mina Rai",
        role: "Graphic Designer",
        experience: "5+ Years Experience",
        expertise: "Visual Design, Illustration",
        image: "https://randomuser.me/api/portraits/women/12.jpg",
        rating: 5,
    },
];

const PopularMentors = () => {
    const [showAll, setShowAll] = useState(false);

    const visibleMentors = showAll ? mentors : mentors.slice(0, 3);

    const handleButtonClick = () => {
        if (!showAll) {
            setShowAll(true);
        } else {
            window.location.href = "https://web-frontend-peach.vercel.app/","_blank";
        }
    };

    return (
        <section id="popular-mentors" className="py-12 pb-16 bg-white">
            <div className="max-w-7xl mx-auto px-6 text-center">

                {/* heading */}
                <h2 className="text-4xl font-extrabold text-gray-900">
                    Popular <span className="text-sky-600">Mentors</span>
                </h2>

                <p className="text-gray-500 text-lg mt-1">
                    Choose from our most popular programs and start your transformation today
                </p>

                {/* mentor grid */}
                <div className="flex flex-wrap justify-center gap-8 mt-10 cursor-pointer">
                    {visibleMentors.map((mentor) => (
                        <div
                            key={mentor.id}
                            className="w-[350px] bg-white rounded-2xl p-8 border border-blue-100 shadow-sm 
                                       hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
                        >
                            {/* image */}
                            <div className="flex justify-center mb-5">
                                <img
                                    src={mentor.image}
                                    alt={mentor.name}
                                    className="w-20 h-20 rounded-full object-cover border-2 border-sky-600"
                                />
                            </div>

                            {/* name + role */}
                            <h3 className="text-xl font-semibold text-gray-900">{mentor.name}</h3>
                            <p className="text-gray-500 mt-1">{mentor.role}</p>

                            {/* experience */}
                            <p className="text-sky-600 font-semibold mt-2">{mentor.experience}</p>

                            {/* expertise */}
                            <p className="text-gray-500 mt-2 leading-relaxed px-2">
                                Expertise: {mentor.expertise}
                            </p>

                            {/* rating */}
                            <div className="flex justify-center mt-2 text-yellow-500">
                                {Array.from({ length: 5 }).map((_, i) => {
                                    const fullStars = Math.floor(mentor.rating);
                                    const isHalf = mentor.rating % 1 !== 0 && i === fullStars;

                                    if (i < fullStars) {
                                        return <FaStar key={i} size={20} />;
                                    } else if (isHalf) {
                                        return <FaStarHalfAlt key={i} size={20} />;
                                    } else {
                                        return <FaRegStar key={i} size={20} />;
                                    }
                                })}
                            </div>
                        </div>
                    ))}
                </div>

                {/* button */}
                <div className="mt-12">
                    <button
                        onClick={handleButtonClick}
                        className="bg-pink-900 text-white px-10 py-3 cursor-pointer rounded-xl font-semibold hover:bg-pink-800 transition"
                    >
                        {!showAll ? "View More Mentors" : "View All Mentors"}
                    </button>
                </div>
            </div>
        </section>
    );
};

export default PopularMentors;
