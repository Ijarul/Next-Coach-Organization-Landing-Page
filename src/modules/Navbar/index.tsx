import { Link as RouterLink, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import logo from "../../assets/next_coach.svg";

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();
      const [isMenuOpen, setIsMenuOpen] = useState(false);

       const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const goToSection = (sectionId: string) => {
        const NAVBAR_HEIGHT = 80; // adjust based on your real navbar height

        if (location.pathname !== "/") {
            navigate("/", { state: { scrollTo: sectionId } });
        } else {
            const el = document.getElementById(sectionId);
            if (el) {
                const top = el.getBoundingClientRect().top + window.scrollY - NAVBAR_HEIGHT;

                window.scrollTo({
                    top,
                    behavior: "smooth",
                });
            }
        }
    };


    return (
        <>
        <nav id="navbar" className="flex justify-between items-center px-4 md:px-8 py-4 bg-white shadow-sm sticky top-0 z-50">
 <div className="flex items-center gap-4">
             {/* Mobile Menu Toggle */}
                    <div className="lg:hidden flex items-center">
                        <button onClick={toggleMenu} className="text-sky-600 focus:outline-none hover:text-pink-600 transition cursor-pointer">
                            {isMenuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
                        </button>
                    </div>
            {/* Logo → Navigate to correct top */}
           
                <RouterLink to="/">
                    <img
                        src={logo}
                        alt="Next Coach"
                        className="h-8 md:h-12 cursor-pointer"
                        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    />
                </RouterLink>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex space-x-6 text-gray-700 font-medium ml-8">

                    <button onClick={() => goToSection("why-us")} className="hover:text-pink-600 text-sky-600 cursor-pointer transition">
                        Why Us
                    </button>

                    <button onClick={() => goToSection("how-it-works")} className="hover:text-pink-600 text-sky-600 cursor-pointer transition">
                        How It Works
                    </button>

                    <button onClick={() => goToSection("opportunities")} className="hover:text-pink-600 text-sky-600 cursor-pointer transition">
                        Opportunities
                    </button>

                    <button onClick={() => goToSection("testimonials")} className="hover:text-pink-600 text-sky-600 cursor-pointer transition">
                        Testimonials
                    </button>

                    {/* <button onClick={() => goToSection("trending-events")} className="hover:text-pink-600 text-sky-600 cursor-pointer transition">
                        Live Events
                    </button> */}

                    {/* <button onClick={() => goToSection("popular-mentors")} className="hover:text-pink-600 text-sky-600 cursor-pointer transition">
                        Mentors
                    </button> */}

                    <button onClick={() => goToSection("contact-us")} className="hover:text-pink-600 text-sky-600 cursor-pointer transition">
                        Contact Us
                    </button>

                    <button onClick={() => goToSection("faq")} className="hover:text-pink-600 text-sky-600 cursor-pointer transition">
                        FAQ
                    </button>

                    {/* <button onClick={() => goToSection("about-us")} className="hover:text-pink-600 text-sky-600 cursor-pointer transition">
                        About Us
                    </button> */}

                    <RouterLink
                        to="/about-us"
                        className="hover:text-pink-600 text-sky-600 cursor-pointer transition"
                        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    >
                        About Us
                    </RouterLink>
                </div>
            </div>

            {/* Right Buttons */}
             <div className="flex items-center gap-4 md:gap-6">
                    <button className="hover:text-pink-600 text-sky-600 font-medium cursor-pointer transition text-sm md:text-base" onClick={() => window.open("https://web-frontend-peach.vercel.app/", "_blank")}>
                        Login
                    </button>

                    <button className="bg-pink-600 hover:bg-pink-500 text-white px-3 md:px-4 py-1.5 md:py-2 rounded-lg cursor-pointer transition shadow-md text-sm md:text-base whitespace-nowrap"
                        onClick={() => window.open("https://web-frontend-peach.vercel.app/sign-up", "_blank")}>
                        Create a Free Account
                    </button>
                </div>
        </nav>
         {/* Overlay */}
            {isMenuOpen && (
                <div
                    className="fixed inset-0  bg-opacity-50 z-40 lg:hidden transition-opacity duration-300"
                    onClick={toggleMenu}
                />
            )}

            {/* Mobile Sidebar Menu */}
            <div className={`fixed top-0 left-0  w-[60%] max-w-[280px] bg-gradient-to-br from-sky-50 to-pink-50 shadow-2xl z-50 lg:hidden transform transition-transform duration-300 ease-in-out rounded-r-2xl ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex flex-col h-auto">
                    {/* Header */}
                    <div className="flex items-center justify-between p-6 border-b border-gray-200">
                        <img src={logo} alt="Next Coach" className="h-8 cursor-pointer" />
                        <button onClick={toggleMenu} className="text-sky-600 hover:text-pink-600 transition cursor-pointer">
                            <FiX size={24} />
                        </button>
                    </div>

                    {/* Menu Items */}
                    <div className="flex-1 flex flex-col py-6 px-6 space-y-4 overflow-y-auto">
                        <button onClick={() => { goToSection("why-us"); toggleMenu(); }} className="text-sky-600 hover:text-pink-600 font-medium transition text-left py-2 cursor-pointer">
                            Why Us
                        </button>
                        <button onClick={() => { goToSection("how-it-works"); toggleMenu(); }} className="text-sky-600 hover:text-pink-600 font-medium transition text-left py-2 cursor-pointer">
                            How It Works
                        </button>
                        <button onClick={() => { goToSection("opportunities"); toggleMenu(); }} className="text-sky-600 hover:text-pink-600 font-medium transition text-left py-2 cursor-pointer">
                            Opportunities
                        </button>
                         <button onClick={() => { goToSection("testimonials"); toggleMenu(); }} className="text-sky-600 hover:text-pink-600 font-medium transition text-left py-2 cursor-pointer">
                            Testimonials
                        </button>
                         <button onClick={() => { goToSection("contact-us"); toggleMenu(); }} className="text-sky-600 hover:text-pink-600 font-medium transition text-left py-2 cursor-pointer">
                            Contact Us
                        </button>
                         
                        <button onClick={() => { goToSection("faq"); toggleMenu(); }} className="text-sky-600 hover:text-pink-600 font-medium transition text-left py-2 cursor-pointer">
                            FAQ
                        </button>
                        <RouterLink
                            to="/about-us"
                            className="text-sky-600 hover:text-pink-600 font-medium transition text-left py-2"
                            onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }); toggleMenu(); }}
                        >
                            About Us
                        </RouterLink>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Navbar;
