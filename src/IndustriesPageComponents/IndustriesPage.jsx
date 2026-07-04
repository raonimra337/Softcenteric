import "./industriesPage.css";

const industries = [
  {
    title: "Healtcare",
    image: "src/assets/HomePage-Images/healthcare.png",
    desc: "We build secure healthcare platforms, EMR systems, and patient engagement applications.",
  },
  {
    title: "Financial Services",
    image: "src/assets/HomePage-Images/finance.webp",
    desc: "FinTech solutions focused on security, compliance, and digital banking.",
  },
  {
    title: "Technology",
    image: "src/assets/HomePage-Images/technology.webp",
    desc: "Scalable SaaS platforms and innovative software solutions.",
  },

  {
    title: "Retail",
    image: "src/assets/HomePage-Images/retail.webp",
    desc: "E-commerce websites, POS systems, and customer experience platforms.",
  },

  {
    title: "Education",
    image: "src/assets/HomePage-Images/education.png",
    desc: "EdTech platforms such as LMS, virtual classrooms, and AI-based adaptive learning tools.",
  },

  {
    title: "Transportation",
    image: "src/assets/HomePage-Images/fleet.png",
    desc: "Fleet management, logistics, and mobility platforms designed for real-time optimization.",
  },

  {
    title: "Real Estate",
    image: "src/assets/HomePage-Images/realestate.png",
    desc: "Property management systems, virtual tour platforms, and CRM solutions for real estate professionals.",
  },
];

function IndustriesPage() {
  return (
    <>
      {/* Hero Section */}

      <section className="industries-hero">

        <div className="industries-header">

          <span className="industry-tag">
            INDUSTRIES WE SERVE
          </span>

          <h2>
            Delivering <span>Digital</span>
            <br />
            Solutions Across <span>Industries</span>
          </h2>

          <p>
            From startups to enterprises, SoftCenteric empowers businesses with
            innovative websites, mobile applications and software solutions
            tailored for every industry.
          </p>

        </div>

      </section>

      {/* Cards Section */}

      <section className="industries-cards">

        <div className="industries-list">

          {industries.map((industry, index) => (
  <div className="industry-card" key={index}>

    <div className="industry-content">
      <h3>{industry.title}</h3>
      <p>{industry.desc}</p>
    </div>

    <div className="industry-image">
      <img src={industry.image} alt={industry.title} />
    </div>

  </div>
))}

        </div>

      </section>
    </>
  );
}

export default IndustriesPage;