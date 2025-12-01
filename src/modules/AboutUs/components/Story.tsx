import React from "react";

const StorySection: React.FC = () => {
  return (
    <section className="w-full py-12 px-6 pb-16 flex justify-center bg-[#ebeef8]">
      {/* Reduced width for more compact text */}
      <div className="max-w-4xl text-center">

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-10">
          Our <span className="text-sky-600">Story</span>
        </h2>

        {/* Paragraph 1 */}
        <p className="text-gray-500 text-lg md:text-xl leading-[1.4] mb-10">
          The idea of Next Coach was born out of a simple observation — that true
          learning happens when experience meets curiosity. Our founders noticed
          how learners often lacked guidance and mentors struggled to find
          impactful ways to share their expertise. That’s when Next Coach took
          shape: a platform designed to unite both worlds.
        </p>

        {/* Paragraph 2 */}
        <p className="text-gray-500 text-lg md:text-xl leading-[1.4] mb-10">
          Starting as a small initiative to make mentorship accessible, we’ve
          evolved into a dynamic ecosystem where mentors inspire, students
          achieve, and organizations nurture future talent. We’re not just a
          platform — we’re a movement focused on human connection, empowerment,
          and growth.
        </p>

        {/* Paragraph 3 */}
        <p className="text-gray-500 text-lg md:text-xl leading-[1.4]">
          Today, Next Coach continues to grow with technology and community. Our
          journey reflects our belief that mentorship is more than teaching —
          it’s about creating lifelong impact and shaping the leaders of tomorrow.
        </p>

      </div>
    </section>
  );
};

export default StorySection;
