import person from "../../assets/images/nandha_profile.png";
import "./introduction.css";
import InformationSummary from "./InformationSummary";
import HeroBackground from "./HeroBackground";

// Information summary data
const informationSummaryData = [
  {
    id: 1,
    title: "Education",
    description: "B.E. CSE",
  },
  {
    id: 2,
    title: "CGPA",
    description: "7.8",
  },
  {
    id: 3,
    title: "Internship",
    description: "Full-Stack",
  },
];

const Introduction = () => {
  return (
    <div className="relative overflow-hidden">
      {/* Premium Animated Hero Background */}
      <HeroBackground />

      <div
        className="relative z-10 flex max-lg:flex-col-reverse sm:justify-between pt-10 lg:pt-31.5 lg:mb-27.5 max-xl:gap-2 p-2 max-xxl:px-4 content"
        id="introduction"
      >
        <div className="w-full flex flex-col justify-between max-lg:text-center">
          <div className="pt-13 me-31.5 w-full lg:w-auto transition-all duration-500">
            <p className="text-3xl xxs:text-4xl sm:max-xl:text-5xl xl:text-6xl font-semibold w-full">
              Hello, I’m
              <span className="text-nowrap shrink-0 inline-block w-full text-picto-primary">
                Nandhadheepan Subanesan
              </span>
            </p>
            <p className="text-xs xxs:text-lg lg:text-[18px] my-6 text-gray-700">
              I'm a <span className="bg-highlight font-medium">Full-Stack Web Developer</span>{" "}
              and <span className="bg-highlight font-medium">B.E. Computer Science Student</span> based in
              Pollachi, Tamil Nadu. I strive to create efficient web solutions, continuously learn new technologies, and contribute to innovative and impactful software projects.
            </p>
            <p className="text-center lg:text-start">
              <a
                className="btn-primary btn btn-xs xxs:btn-lg text-white shadow-lg shadow-purple-200"
                href="mailto:nandhadheepan0215@gmail.com"
              >
                Say Hello!
              </a>
            </p>
          </div>
          <div className="mx-auto lg:mx-0 relative">
            <div className="grid max-xxs:grid-flow-col grid-cols-3 w-fit mt-10 gap-1">
              {informationSummaryData.map((item) => (
                <InformationSummary key={item.id} item={item} />
              ))}
            </div>
          </div>
        </div>
        <div
          className={`max-w-134 w-full h-full max-lg:mx-auto aspect-[536/636] relative z-10`}
        >
          {/* Soft Radial Glow behind Profile Image */}
          <div
            className="absolute -inset-6 rounded-3xl blur-2xl opacity-75 animate-pulse pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(124, 58, 237, 0.35) 0%, rgba(79, 70, 229, 0.25) 45%, rgba(6, 182, 212, 0.2) 75%, transparent 100%)",
            }}
          />
          <img
            className={`shadow-2xl shadow-purple-200/60 w-full h-full relative z-10 bottom-0 object-cover bg-white rounded-3xl border-2 border-white`}
            src={person}
            alt="Nandhadheepan Subanesan"
          />
        </div>
      </div>
    </div>
  );
};

export default Introduction;
