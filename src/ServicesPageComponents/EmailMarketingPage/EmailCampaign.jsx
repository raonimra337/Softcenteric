import "./emailCampaign.css";
import {
  FaBullhorn,
  FaEnvelopeOpenText,
  FaReceipt,
  FaRedoAlt,
  FaHandshake,
  FaCalendarAlt,
} from "react-icons/fa";

const campaigns = [
  {
    icon: <FaBullhorn />,
    title: "Promotional Campaigns",
    desc: "Increase sales with targeted promotional emails featuring exclusive offers, product launches, seasonal discounts, and special announcements designed to drive clicks and conversions.",
  },
  {
    icon: <FaEnvelopeOpenText />,
    title: "Newsletter Campaigns",
    desc: "Keep your audience informed with engaging newsletters that share company updates, industry insights, valuable tips, and content that strengthens customer relationships.",
  },
  {
    icon: <FaReceipt />,
    title: "Transactional Emails",
    desc: "Deliver automated order confirmations, invoices, shipping updates, password resets, and account notifications that improve customer experience and build trust.",
  },
  {
    icon: <FaRedoAlt />,
    title: "Re-engagement Emails",
    desc: "Reconnect with inactive subscribers through personalized email campaigns that encourage customers to return, interact, and become loyal buyers again.",
  },
  {
    icon: <FaHandshake />,
    title: "Welcome Email Series",
    desc: "Create a strong first impression with automated welcome emails that introduce your brand, explain your services, and build lasting customer relationships.",
  },
  {
    icon: <FaCalendarAlt />,
    title: "Seasonal Campaigns",
    desc: "Promote holiday offers, festive discounts, and special events with strategic email campaigns that maximize engagement and boost sales throughout the year.",
  },
];

function EmailCampaign() {
  return (
    <section className="emailCampaign">
      <div className="container">

        <div className="campaignHeading">
          <h2>
            Popular <span>Email Marketing</span> Campaigns
          </h2>

          <p>
            At Softcentric, we create result-driven email marketing campaigns
            that strengthen customer relationships, increase engagement, and
            generate measurable business growth through personalized
            communication.
          </p>
        </div>

        <div className="campaignGrid">
          {campaigns.map((item, index) => (
            <div className="campaignCard text-center" key={index}>
              <div className="campaignIcon">{item.icon}</div>

              <h3>{item.title}</h3>

              <p>{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default EmailCampaign;