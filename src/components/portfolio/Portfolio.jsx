import Projects from "./Projects";
import tripGoImg from "../../assets/images/portfolio-images/trip_go.png";
import arduinoFireImg from "../../assets/images/portfolio-images/arduino_fire.png";
import card3 from "../../assets/images/portfolio-images/card-3.png";
import card4 from "../../assets/images/portfolio-images/card-4.png";
import card5 from "../../assets/images/portfolio-images/card-5.png";
import card6 from "../../assets/images/portfolio-images/card-6.png";

const projectData = [
  {
    id: 1,
    image: tripGoImg,
    category: "WEB APPLICATION (NOV 2025)",
    title: "Trip Go Web Application",
    description:
      "Trip Go Holiday helps users plan and book trips easily. Search destinations, view holiday packages, compare prices, and book travel based on needs and budget.",
    link: "https://github.com/Nandhadheepan",
  },
  {
    id: 2,
    image: arduinoFireImg,
    category: "HARDWARE & IOT (APRIL 2025)",
    title: "Fire & Smoke Detection System",
    description:
      "Safety system using Arduino Uno, flame sensor, and MQ2 gas sensor for real-time fire and smoke detection with instant buzzer alerts.",
    link: "https://github.com/Nandhadheepan",
  },
  {
    id: 3,
    image: card3,
    category: "FULL-STACK DEVELOPMENT",
    title: "Ideal Formatic Web Suite",
    description:
      "Frontend and backend application design created during full-stack web development internship at Ideal Formatic Software Technology, Salem.",
    link: "https://github.com/Nandhadheepan",
  },
  {
    id: 4,
    image: card4,
    category: "DATABASE MANAGEMENT",
    title: "MySQL & MongoDB Data Systems",
    description:
      "Relational and NoSQL database management systems built with optimized queries, relational schemas, and Node.js REST API persistence.",
    link: "https://github.com/Nandhadheepan",
  },
  {
    id: 5,
    image: card5,
    category: "WEB & PROBLEM SOLVING",
    title: "Inter-College Quiz Champion App",
    description:
      "Interactive quiz platform designed for competitive technical events, securing 1st place in the Inter-College Quiz event in November 2025.",
    link: "https://github.com/Nandhadheepan",
  },
  {
    id: 6,
    image: card6,
    category: "REACT & TAILWIND",
    title: "Developer Portfolio Website",
    description:
      "Modern, responsive web application showcasing full-stack skills, technical projects, academic education, and contact channels.",
    link: "https://github.com/Nandhadheepan",
  },
];

const Portfolio = () => {
  return (
    <div
      className="content mt-10 md:mt-15 xl:mt-25 mb-10 md:mb-25 max-xxl:p-2"
      id="portfolio"
    >
      <div className="xl:mb-17.5 mb-5">
        <div className="max-sm:px-2 text-center mx-auto max-w-144.25">
          <p className="section-title ">Projects & Highlights</p>
          <p className="font-normal text-[18px] max-sm:text-[14px] pt-6 text-gray-400">
            A showcase of my recent full-stack web applications, IoT embedded systems, and database engineering projects.
          </p>
        </div>
      </div>
      <div className="mx-auto flex justify-center">
        <div className="grid xl:grid-cols-3 md:grid-cols-2 gap-6">
          {projectData.map((data, index) => (
            <Projects data={data} key={index} />
          ))}
        </div>
      </div>
      <div className="text-center">
        <a
          href="https://github.com/Nandhadheepan"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary py-3 px-6 mt-12.5 text-center text-[16px] font-semibold"
        >
          View More on GitHub
        </a>
      </div>
    </div>
  );
};

export default Portfolio;
