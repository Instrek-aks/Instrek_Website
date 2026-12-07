import React, { lazy, useEffect, useState } from "react";
import TeamCard from "./TeamCard";
//const TeamCard = lazy(() => import("./TeamCard"));
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";

const teamMembers = [
  {
    id: 1,
    name: "Vineet Sharma",
    role: "Founder",
    image: "/optimized/Vineet.webp",
    bio: "Vineet brings bold ideas and cutting-edge tech strategies to Instrek. An IIM Ahmedabad alum with a knack for big-picture thinking and the details that make them work.",
    linkedinUrl: "https://www.linkedin.com/in/vineet82/",
    location: "Delhi, IND",
  },
  {
    id: 2,
    name: "Sanjana Wadhwa",
    role: "Chief Executive Officer",
    image: "/optimized/sanjanO.webp",
    bio: "With over 11 years in technology leadership, Sanjana has led global teams to deliver innovative solutions across industries. An IIM Ahmedabad alum, she brings sharp strategic insight and a collaborative spirit.",
    linkedinUrl: "https://www.linkedin.com/in/sanjanawadhwa94/",
    location: "Delhi, IND",
  },
  {
    id: 10,
    name: "Maayank P Tiwari",
    role: "Senior Advisor",
    image: "/maayak.png",
    bio: "Senior advisor with experience across industry and government. Previously advised Patanjali at a senior level and served as a Nodal Officer in Gujarat. Brings business and public-sector depth to Instrek's growth and partnerships.",
    location: "Gujarat, IND",
  },
  {
    id: 3,
    name: "Sharath M",
    role: "Fractional CTO",
    image: "/optimized/sharat2.jpg",
    bio: "Sharath specializes in Products/Platforms, Blockchain, and IoT, with a passion for developing next-gen technology solutions that work in the real world.",
    linkedinUrl: "https://www.linkedin.com/in/sharath-m-instrek/",
    location: "Karnataka, IND",
  },
  {
    id: 4,
    name: "Gaurab Ganguly",
    role: "Non-Executive Strategic Advisor",
    image: "/optimized/gaurab.webp",
    bio: "A GTM strategist and problem-solver, Gaurab helps teams move smarter and faster with a sharp eye for market fit and tactical execution.",
    linkedinUrl: "https://www.linkedin.com/in/gaurabganguly/",
    location: "Warsaw, Poland",
  },
  {
    id: 5,
    name: "Sankalp G",
    role: "Principal Technologist - R&D and Innovations",
    image: "/optimized/sankalp.webp",
    bio: "An IIT Bombay innovator, Sankalp loves building next-gen tech across drones, robotics, IoT, and EVs. He's the go-to guy for big, bold ideas at Instrek.",
    linkedinUrl: "https://www.linkedin.com/in/sankalp-gupta-tcoe-811733248/",
    location: "Rajasthan, IND",
  },
  {
    id: 6,
    name: "Lt Col Narender Singh",
    role: "Innovations Leader – Robotics & Drones",
    image: "/optimized/narend.jpg",
    bio: "With 25 years in Defence and an IIM Ahmedabad background, Narender now leads our robotics and drone innovations, bringing battle-tested ideas to life at Instrek.",
    linkedinUrl: "https://www.linkedin.com/in/narendersingh1168/",
    location: "Delhi, IND",
  },
  {
    id: 7,
    name: "Aryavarta Singh",
    role: "Research & Development Head",
    image: "/optimized/aryavarta.webp",
    bio: "A true robotics enthusiast who loves building Rovers and AMRs, Aryavarta is the brain behind many of our coolest drone innovations at Instrek.",
    linkedinUrl: "https://www.linkedin.com/in/aryavarta-singh-832689195/",
    location: "Karnataka, IND",
  },
  {
    id: 8,
    name: "Anjali Chaurasia",
    role: "Technology Ecosystem Recruiter",
    image: "/optimized/anjali.jpg",
    bio: "Anjali is shaping Instrek's culture by finding the right people and partners, always ready to keep us moving forward at speed.",
    linkedinUrl: "https://www.linkedin.com/in/anjalic97/",
    location: "Delhi, IND",
  },
  {
    id: 9,
    name: "Vivek Kolekar",
    role: "Mechanical Design & Manufacturing Expert",
    image: "/optimized/vivek.webp", // (Consider updating with a unique image for Vivek)
    bio: "Vivek turns ideas into real, buildable drone parts. He's all about making sure our designs work in the real world, not just on a screen.",
    linkedinUrl: "https://www.linkedin.com/in/vivek-kolekar-19689721b",
    location: "Karnataka, IND",
  },
];

const Team = () => {
  const navigate = useNavigate();
  const [visibleMembers, setVisibleMembers] = useState(8);

  const handleBackClick = () => {
    navigate("/");
    // Add a small delay to ensure navigation completes before scrolling
    setTimeout(() => {
      const teamSection = document.getElementById("team");
      if (teamSection) {
        teamSection.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  // Show more members on larger screens with balanced layouts
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width >= 1280) {
        // xl screens - show 8 (4-4 pattern)
        setVisibleMembers(8);
      } else if (width >= 1024) {
        // lg screens - show 9 (3-3-3 pattern)
        setVisibleMembers(9);
      } else if (width >= 640) {
        // sm screens - show 8 (2-2-2-2 pattern)
        setVisibleMembers(8);
      } else {
        setVisibleMembers(8); // mobile - show all 8
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <div className="relative w-full overflow-hidden min-h-fit lg:min-h-screen">
        {/* Background image layer */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage:
              "linear-gradient(to top, rgba(0,0,0,0.9), rgba(0,0,0,0.7), rgba(0,0,0,0.4)), url('./optimized/ourteamR.webp')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        ></div>

        {/* Content layer */}
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-12 lg:py-16 bg-transparent">
          <div className="max-w-7xl mx-auto">
            {/* Header Section */}
            <div className="text-center mb-12 lg:mb-16">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-[#EA6220] mb-4">
                OUR TEAM
              </h2>
              <h3 className="text-lg sm:text-xl lg:text-2xl xl:text-3xl text-white font-light max-w-4xl mx-auto leading-relaxed">
                Driven by Purpose, Powered by Innovation
              </h3>
            </div>

            {/* Team Grid - Balanced layouts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8 xl:gap-10">
              {teamMembers.slice(0, visibleMembers).map((member) => (
                <div key={member.id} className="flex justify-center w-full h-full">
                  <TeamCard
                    name={member.name}
                    role={member.role}
                    image={member.image}
                    bio={member.bio}
                    linkedinUrl={member.linkedinUrl}
                    location={member.location}
                  />
                </div>
              ))}
            </div>

            {/* Show More Button - Only if there are more members to show */}
            {/* {visibleMembers < teamMembers.length && (
              <div className="text-center mt-12">
                <button
                  onClick={() => setVisibleMembers(teamMembers.length)}
                  className="inline-flex items-center px-8 py-4 border-2 border-[#ea4820] text-lg font-semibold rounded-lg text-[#ea4820] hover:bg-[#ea4820] hover:text-white transition-all duration-300 transform hover:scale-105"
                >
                  View All Team Members
                </button>
              </div>
            )} */}

            {/* Call to Action */}
            <div className="text-center mt-16">
              <button
                onClick={() => navigate("/team")}
                className="inline-flex items-center px-8 py-4 bg-[#ea4820] hover:bg-[#ea4820]/90 text-white text-lg font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Know More About Our Team
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Team;
