import { useState } from "react";
import "./part3.css";

const socialFaqData = [
  {
    title: "Strategic Content Planning",
    content:
      "We create well-planned content strategies tailored to your brand, ensuring every post aligns with your business goals and engages the right audience across all social media platforms.",
  },
  {
    title: "Creative Visual Design",
    content:
      "Our team designs eye-catching graphics, reels, stories, and promotional content that strengthen your brand identity and capture audience attention.",
  },
  {
    title: "Audience Engagement",
    content:
      "We help businesses build meaningful relationships with their audience through timely responses, interactive campaigns, and consistent community management.",
  },
  {
    title: "Paid Advertising Campaigns",
    content:
      "Our targeted Facebook, Instagram, LinkedIn, and TikTok advertising campaigns are optimized to increase reach, generate quality leads, and maximize return on investment.",
  },
  {
    title: "Performance Analytics",
    content:
      "We monitor campaign performance using advanced analytics and provide detailed reports with actionable insights to continuously improve marketing results.",
  },
  {
    title: "Brand Awareness",
    content:
      "Through consistent messaging, engaging content, and strategic campaigns, we help businesses increase brand recognition and establish a strong online presence.",
  },
  {
    title: "Trend-Based Marketing",
    content:
      "Our social media strategies stay updated with the latest industry trends, platform algorithms, and audience behaviors to keep your brand relevant and competitive.",
  },
  {
    title: "Consistent Growth & Support",
    content:
      "We provide ongoing campaign management, content optimization, and strategic support to ensure sustainable social media growth and long-term success.",
  },
];

const SocialMediaQA = () => {
  const [openedItem, setOpenedItem] = useState(null);

  const handleToggle = (index) => {
    setOpenedItem(openedItem === index ? null : index);
  };

  return (
    <section className="socialFaqSection">
      <div className="container">
        <h1 className="socialFaqHeading">
          What Makes Social Media <br />
          Marketing Services <br />
          Truly Effective?
        </h1>

        <p className="socialFaqIntro">
          Effective social media marketing goes beyond posting content. It
          combines strategy, creativity, audience engagement, paid advertising,
          and performance analysis to build a powerful online presence and drive
          measurable business growth.
        </p>

        <div className="socialFaqWrapper">
          {socialFaqData.map((item, index) => (
            <div className="socialFaqItem" key={index}>
              <button
                className="socialFaqButton"
                onClick={() => handleToggle(index)}
              >
                <span className="socialFaqIcon">
                  {openedItem === index ? "−" : "+"}
                </span>

                {index + 1}. {item.title}
              </button>

              {openedItem === index && (
                <div className="socialFaqContent">
                  <p>{item.content}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialMediaQA;