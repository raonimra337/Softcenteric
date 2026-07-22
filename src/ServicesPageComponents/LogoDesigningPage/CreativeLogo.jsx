import "./creativeLogo.css";

import logo1 from "../../assets/Services-images/logo1.png";
import logo2 from "../../assets/Services-images/logo2.png";
import logo3 from "../../assets/Services-images/logo3.png";
import logo4 from "../../assets/Services-images/logo4.png";
import logo5 from "../../assets/Services-images/logo5.png";

const logos = [
  logo1,
  logo2,
  logo3,
  logo4,
  logo5,
];

function CreativeLogo() {
  return (
    <section className="creative-logo">
      <div className="container">

        <div className="creative-heading">
          <h2>
            Creative Logos
          </h2>
        </div>

        <div className="logo-gallery">

          {logos.map((img, index) => (
            <div className="logo-card" key={index}>
              <img src={img} alt={`Logo ${index + 1}`} />
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default CreativeLogo;