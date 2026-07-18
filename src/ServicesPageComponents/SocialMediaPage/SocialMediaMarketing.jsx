import "./part1.css";
import PartFour from "./PartFour";
import PartThree from "./PartThree";
import PartTwo from "./PartTwo";

function SocialMediaMarketing() {
  return (
    <section>

      <div className="container-fluid smm-hero">

        <div className="smm-hero-content">

          <h3 className="hero-tag">
            SOCIAL MEDIA MARKETING
          </h3>

          <h1>
            Grow Your Brand Through
            <span> Strategic Social Media Marketing</span>
          </h1>

          <p>
            At <strong>Softcentric</strong>, we help businesses build a powerful
            digital presence with creative content, targeted campaigns, and
            data-driven marketing strategies. From increasing brand awareness
            to generating quality leads, our social media experts create
            engaging experiences that turn audiences into loyal customers.
          </p>

          <p>
            Whether you're a startup, growing business, or enterprise,
            we manage your social media platforms with compelling visuals,
            audience-focused content, paid advertising, and performance
            analytics to maximize engagement and deliver measurable results
            across Facebook, Instagram, LinkedIn, TikTok, and more.
          </p>

        </div>

      </div>

      <PartTwo />
      <PartThree />
      <PartFour />

    </section>
  );
}

export default SocialMediaMarketing;