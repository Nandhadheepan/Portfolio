import Roles from "./Roles";

const rolesData = [
  {
    id: 1,
    title: "Frontend & Frameworks",
    description:
      "Proficient in React, Node.js, Express.js, HTML5, CSS3, JavaScript, and building dynamic, user-friendly web interfaces.",
  },
  {
    id: 2,
    title: "Database & Backend Systems",
    description:
      "Experienced in Relational & NoSQL Database Management using MySQL and MongoDB, RESTful APIs, and server logic.",
  },
  {
    id: 3,
    title: "Programming & Hardware IoT",
    description:
      "Solid foundation in Java, Python, and C programming, plus real-time IoT hardware development with Arduino Uno & sensors.",
  },
  {
    id: 4,
    title: "Soft Skills & Analytical Thinking",
    description:
      "Good verbal and written communication, analytical thinking, root cause analysis, and proactive team collaboration.",
  },
];

const Profession = () => {
  return (
    <div
      className="content grid md:grid-cols-2 max-xxl:px-4 xxl:px-2 py-10 md:py-15 lg:py-37.5"
      id="services"
    >
      <div className="flex flex-col justify-between h-fit md:pe-8 lg:pe-35.75 max-md:text-center my-auto">
        <p className="section-title max-md:text-center">Technical & Soft Skills</p>
        <div className="mt-6 text-[14px]">
          <p className="text-xs sm:text-lg font-normal text-gray-400 mb-4">
            Area of Interest: <span className="text-picto-primary font-semibold">Web Development</span>
          </p>
          <p className="text-xs sm:text-lg font-normal text-gray-400">
            Equipped with modern web technologies, database management tools, and problem-solving methodologies to craft efficient end-to-end software applications.
          </p>
        </div>
        <a
          href="mailto:nandhadheepan0215@gmail.com"
          className="mt-5 md:mt-12.5 btn btn-primary text-white w-fit md:py-3 md:px-6 text-[12px] sm:text-[16px] font-semibold max-md:mx-auto max-md:mb-5"
        >
          Get in Touch
        </a>
      </div>
      <div className="">
        {rolesData.map((role, index) => (
          <Roles role={role} key={index} />
        ))}
      </div>
    </div>
  );
};

export default Profession;
