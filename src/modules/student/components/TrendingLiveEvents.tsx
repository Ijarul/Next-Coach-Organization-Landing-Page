import React, { useState } from "react";
import { FaStar } from "react-icons/fa";
import { FaUserGroup } from "react-icons/fa6";
import { BsSoundwave } from "react-icons/bs";
import { GrAnnounce } from "react-icons/gr";
import { Clock } from "lucide-react";

import course1 from "../../../assets/Course Images 1.svg";
import course2 from "../../../assets/Course Images 2.svg";
import course3 from "../../../assets/Course Images 3.svg";
import Diamond from "../../../assets/Diamond.svg";

const events = [
    {
        id: 1,
        title: "Learn Ethical Hacking From Scratch 2021",
        eventType: "Live Class",
        category: "IT & SOFTWARE",
        price: "Rs. 2000",
        instructor: "Suresh Kumar Yadav",
        rating: 4.5,
        date: "Jan 10–Apr 10",
        seats: "20/50",
        image: course1,
    },
    {
        id: 2,
        title: "Learn Ethical Hacking From Scratch 2021",
        eventType: "Live Class",
        category: "IT & SOFTWARE",
        price: "Rs. 26000",
        instructor: "Suresh Kumar Yadav",
        rating: 4.5,
        date: "2 days left",
        seats: "20/50",
        image: course2,
    },
    {
        id: 3,
        title: "Learn Ethical Hacking From Scratch 2021",
        eventType: "Live Class",
        category: "IT & SOFTWARE",
        price: "Rs. 2000",
        instructor: "Suresh Kumar Yadav",
        rating: 4.5,
        date: "Jan 10–Apr 10",
        seats: "20/50",
        image: course3,
    },

    //  Extra events (dummy repeated)
    { id: 4, title: "Advanced Cyber Security Bootcamp", eventType: "Live Class", category: "IT & SOFTWARE", price: "Rs. 3500", instructor: "Rohit Thapa", rating: 4.8, date: "Feb 5–Apr 5", seats: "18/40", image: course1 },
    { id: 5, title: "Mastering UI/UX Design", eventType: "Webinar", category: "DESIGN", price: "Free", instructor: "Kritika Kharel", rating: 4.7, date: "Tomorrow", seats: "150/300", image: course2 },
    { id: 6, title: "Cloud Computing for Beginners", eventType: "Live Class", category: "CLOUD", price: "Rs. 4500", instructor: "Prakash Nepali", rating: 4.6, date: "This Week", seats: "12/40", image: course3 },
    { id: 7, title: "Digital Marketing 360°", eventType: "Webinar", category: "MARKETING", price: "Free", instructor: "Ashmita Rai", rating: 4.5, date: "4 days left", seats: "80/200", image: course1 },
    { id: 8, title: "Python for Everybody", eventType: "Live Class", category: "IT & SOFTWARE", price: "Rs. 1800", instructor: "Sanjay Sharma", rating: 4.9, date: "Mar 1–Jun 1", seats: "35/60", image: course2 },
    { id: 9, title: "Business Analytics Mastery", eventType: "Live Class", category: "BUSINESS", price: "Rs. 5200", instructor: "Nikita Joshi", rating: 4.7, date: "Feb 10–May 10", seats: "22/45", image: course3 },
];

const TrendingLiveEvents: React.FC = () => {
    const [visibleCount, setVisibleCount] = useState(3);

    const handleClick = () => {
        if (visibleCount < 9) {
            setVisibleCount(9); // show all events
        } else {
            window.open("https://web-frontend-peach.vercel.app/", "_blank"); // new tab
        }
    };

    return (
        <section id="trending-events" className="py-12 pb-16 bg-[#f7fafc]">
            <div className="max-w-7xl mx-auto px-6 text-center">
                <h2 className="text-4xl font-extrabold text-gray-900">
                    Trending <span className="text-pink-600">Live Events</span>
                </h2>
                <p className="text-gray-500 text-lg mt-1">
                    Choose from our most popular programs and start your transformation today
                </p>

                <div className="flex flex-wrap justify-center gap-8 mt-10">
                    {events.slice(0, visibleCount).map((event) => (
                        <article
                            key={event.id}
                            className="relative bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm transition-all duration-300 hover:bg-gray-100 hover:shadow-lg transform hover:-translate-y-1 w-[320px]"
                            style={{ minHeight: 420 }}
                        >
                            {/* top image */}
                            <div className="relative h-56">
                                <img
                                    src={event.image}
                                    alt={event.title}
                                    className="w-full h-full object-cover"
                                />

                                {/* Event tag */}
                                {event.eventType === "Live Class" ? (
                                    <div className="absolute bottom-3 right-3 inline-flex items-center gap-1 bg-green-600 text-white text-[12px] font-medium px-2.5 py-1 rounded-md shadow-sm">
                                        <span>Live Class</span>
                                        <BsSoundwave size={12} />
                                    </div>
                                ) : (
                                    <div className="absolute bottom-3 right-3 inline-flex items-center gap-1 bg-yellow-400 text-black text-[12px] font-medium px-2.5 py-1 rounded-md shadow-sm">
                                        <span>Webinar</span>
                                        <GrAnnounce size={12} />
                                    </div>
                                )}
                            </div>

                            {/* body */}
                            <div className="px-5 py-3 text-left cursor-pointer">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-[12px] font-semibold text-indigo-700 bg-indigo-50 px-2 py-1 rounded-lg">
                                        {event.category}
                                    </span>

                                    <div className="flex items-center gap-2">
                                        {event.eventType === "Webinar" ? (
                                            <div className="flex items-center gap-1">
                                                <img src={Diamond} className="w-4 h-4" />
                                                <span className="text-sky-700 font-semibold text-sm">
                                                    {event.price}
                                                </span>
                                            </div>
                                        ) : (
                                            <span className="text-sky-700 font-semibold text-sm">
                                                {event.price}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <h3 className="text-[17px] font-medium text-gray-900 mb-3 leading-snug">
                                    {event.title}
                                </h3>

                                <div className="flex items-center mb-3">
                                    <img
                                        src="https://randomuser.me/api/portraits/men/35.jpg"
                                        alt={event.instructor}
                                        className="w-9 h-9 rounded-full mr-3 object-cover ring-1 ring-gray-100"
                                    />
                                    <div>
                                        <p className="text-sm font-medium text-gray-700">
                                            {event.instructor}
                                        </p>
                                        <div className="flex items-center text-sm text-gray-600 mt-1">
                                            <FaStar className="text-yellow-500 mr-1" size={14} />
                                            <span className="text-sm font-medium">{event.rating}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* footer */}
                                <div className="flex items-center justify-between text-sm text-gray-600 mt-4 pt-3 border-t border-gray-100">
                                    <div className="flex items-center gap-2">
                                        <Clock className="text-pink-700" size={16} />
                                        <span className="text-pink-700 text-sm font-medium">
                                            {event.date}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <FaUserGroup className="text-purple-600" size={16} />
                                        <span className="text-sm text-gray-700">{event.seats}</span>
                                    </div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="mt-10">
                    <button
                        onClick={handleClick}
                        className="bg-pink-900 text-white px-8 py-3 rounded-xl font-semibold hover:bg-pink-800 transition cursor-pointer"
                    >
                        {visibleCount < 9 ? "View More Events" : "View All Events"}
                    </button>
                </div>
            </div>
        </section>
    );
};

export default TrendingLiveEvents;
