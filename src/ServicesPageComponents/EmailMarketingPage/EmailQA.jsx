import { useState } from "react";
import "./emailQA.css";

const process = [
  {
    title: "1. Strategic Email Planning",
    content:
      "At Softcentric, every successful campaign begins with a clear strategy. We understand your business objectives, target audience, and customer journey to create email marketing campaigns that deliver the right message at the right time.",
  },
  {
    title: "2. Audience Segmentation",
    content:
      "We organize your subscriber list into targeted groups based on customer behavior, interests, demographics, and purchase history. This ensures every email feels relevant and improves engagement and conversions.",
  },
  {
    title: "3. Marketing Automation",
    content:
      "Our team creates automated workflows including welcome emails, abandoned cart reminders, follow-up sequences, and lead nurturing campaigns that save time while keeping customers connected with your brand.",
  },
  {
    title: "4. Performance Analytics",
    content:
      "Softcentric continuously tracks campaign performance through open rates, click-through rates, conversions, and customer engagement to optimize future campaigns and maximize your return on investment.",
  },
  {
    title: "5. Mobile-Friendly Campaigns",
    content:
      "Every email we design is fully responsive and optimized for desktops, tablets, and smartphones, ensuring your audience enjoys a seamless reading experience on every device.",
  },
  {
    title: "6. Personalized Messaging",
    content:
      "We use personalization techniques and customer insights to deliver meaningful email experiences that build trust, strengthen relationships, and encourage long-term customer loyalty.",
  },
  {
    title: "7. Campaign Optimization",
    content:
      "From A/B testing subject lines to improving email content and call-to-actions, Softcentric continuously refines every campaign to achieve higher engagement, better conversions, and sustainable business growth.",
  },
];

function EmailQA() {
  const [active, setActive] = useState(0);

  return (
    <section className="emailQA">
      <div className="container">

        <div className="emailQAHeading">
          <h2>
            Why Choose <span>Softcentric</span> for Email Marketing?
          </h2>

          <p>
            We combine creativity, automation, and data-driven strategies to
            build email marketing campaigns that strengthen customer
            relationships and deliver measurable business growth.
          </p>
        </div>

        <div className="emailAccordion">

          {process.map((item, index) => (
            <div className="emailAccordionItem" key={index}>

              <button
                className="emailAccordionTitle"
                onClick={() => setActive(active === index ? -1 : index)}
              >
                <span>{active === index ? "−" : "+"}</span>
                {item.title}
              </button>

              {active === index && (
                <div className="emailAccordionContent">
                  <p>{item.content}</p>
                </div>
              )}

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default EmailQA;