import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToSection = () => {
  const location = useLocation();

  useEffect(() => {
    const sectionId = location.state?.scrollTo;

    if (sectionId) {
      setTimeout(() => {
        const target = document.getElementById(sectionId);
        if (!target) return;

        // get navbar height dynamically
        const navbar = document.getElementById("navbar");
        const navbarHeight = navbar ? navbar.offsetHeight : 80;

        // calculate final scroll position
        const y =
          target.getBoundingClientRect().top +
          window.scrollY -
          navbarHeight -
          0; // extra spacing so the title is visible

        window.scrollTo({
          top: y,
          behavior: "smooth",
        });
      }, 300);

      // clean state
      window.history.replaceState({}, "");
    }
  }, [location]);

  return null;
};

export default ScrollToSection;
