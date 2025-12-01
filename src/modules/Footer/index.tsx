import { useNavigate } from "react-router-dom";
import {
    FaFacebookF,
    FaTwitter,
    FaInstagram,
    FaLinkedinIn,
    FaYoutube,
    FaTiktok
} from "react-icons/fa";
import { AiOutlineGlobal } from "react-icons/ai";
import logo from "../../assets/Logo.svg";

const Footer = () => {
    const navigate = useNavigate();

    // Navigate to home + scroll to a section
    const goToSection = (sectionId: string) => {
        navigate("/", { state: { scrollTo: sectionId } });
        window.scrollTo({ top: 0, behavior: "instant" });
    };

    return (
        <footer className="bg-[#1E1F22] text-white pt-12 pb-6" id="footer">
            <div className="max-w-8xl ml-16">

                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

                    {/* Logo & Description */}
                    <div>
                        <img
                            src={logo}
                            alt="Next Coach"
                            className="h-12 mb-4 cursor-pointer hover:opacity-80 transition"
                            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                        />
                        <p className="text-gray-300 leading-relaxed">
                            Empowering the next generation of tech professionals through world-class education and mentorship.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-2xl font-semibold mb-8">Quick Links</h3>

                        <ul className="space-y-3 text-gray-300">
                            <li
                                className="cursor-pointer hover:text-white transition"
                                onClick={() => goToSection("why-us")}
                            >
                                Why Mentor
                            </li>

                            <li
                                className="cursor-pointer hover:text-white transition"
                                onClick={() => goToSection("how-it-works")}
                            >
                                How It Works
                            </li>

                            <li
                                className="cursor-pointer hover:text-white transition"
                                onClick={() => goToSection("opportunities")}
                            >
                                Opportunities
                            </li>

                            <li
                                className="cursor-pointer hover:text-white transition"
                                onClick={() => goToSection("testimonials")}
                            >
                                Testimonials
                            </li>

                            {/* <li
                                className="cursor-pointer hover:text-white transition"
                                onClick={() => goToSection("live-events")}
                            >
                                Live Events
                            </li>

                            <li
                                className="cursor-pointer hover:text-white transition"
                                onClick={() => goToSection("popular-mentors")}
                            >
                                Mentors
                            </li> */}
                            <li
                                className="cursor-pointer hover:text-white transition"
                                onClick={() => goToSection("contact-us")}
                            >
                                Contact Us
                            </li>

                            <li
                                className="cursor-pointer hover:text-white transition"
                                onClick={() => goToSection("faq")}
                            >
                                FAQ
                            </li>

                            <li
                                className="cursor-pointer hover:text-white transition"
                                onClick={() => {
                                    window.scrollTo({ top: 0, behavior: "smooth" });
                                    navigate("/about-us");
                                }}
                            >
                                About Us
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-2xl font-semibold mb-8">Contact Us</h3>
                        <p className="text-gray-300">support@nextcoach.com.np</p>
                        <p className="text-gray-300 mt-2">+977 982-099-3099</p>
                        <p className="text-gray-300 mt-2">Kathmandu, Nepal</p>
                    </div>

                    {/* Social + button */}
                    <div>
                        <h3 className="text-2xl font-semibold mb-8">Follow Us</h3>

                        <div className="flex items-center space-x-4 text-gray-200 text-2xl">
                            <a href="https://www.facebook.com/nextcoachlab" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                                <FaFacebookF />
                            </a>
                            <a href="https://www.x.com/nextcoachlab" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                                <FaTwitter />
                            </a>
                            <a href="https://www.instagram.com/nextcoachlab" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                                <FaInstagram />
                            </a>
                            <a href="https://www.linkedin.com/company/nextcoachlab" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                                <FaLinkedinIn />
                            </a>
                            <a href="https://www.youtube.com/nextcoachlab" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                                <FaYoutube />
                            </a>
                            {/* <a href="https://wa.me/9779851234567" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                                <FaWhatsapp />
                            </a> */}
                            <a href="https://www.tiktok.com/nextcoachlab" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                                <FaTiktok />
                            </a>
                            <a href="https://www.nextcoach.com.np/" target="_blank" rel="noopener noreferrer" className="hover:text-white">
                                <AiOutlineGlobal />
                            </a>
                        </div>

                        <button
                            className="mt-4 bg-pink-700 hover:bg-pink-600 text-white px-14 py-3 rounded-lg font-semibold transition"
                            onClick={() => window.open("https://web-frontend-peach.vercel.app/", "_blank")}
                        >
                            Start Learning Today
                        </button>
                    </div>
                </div>

                {/* Divider */}
                <div className=" h-[1.5px] bg-gray-800 mt-6 w-[1380px]  "></div>

                <p className="text-center text-gray-500 mt-6">
                    ©2025 Next Coach LTD. All rights reserved
                </p>
            </div>
        </footer>
    );
};

export default Footer;
