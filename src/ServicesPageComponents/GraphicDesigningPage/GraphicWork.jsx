import "./graphicWork.css";

import work1 from "../../assets/Services-images/g1.png";
import work2 from "../../assets/Services-images/g2.png";
import work3 from "../../assets/Services-images/g3.png";
import work4 from "../../assets/Services-images/g4.png";

function GraphicWork() {
  return (
    <section>
      <div className="container-fluid graphic-work p-5">

        <div className="graphic-heading">
          <span>OUR PORTFOLIO</span>
          <h2>Our Works</h2>
        </div>

        {/* Row 1 */}
        <div className="graphic-row pb-4">

          <div className="left-image">
            <img src={work1} alt="graphic-image" />
          </div>

          <div className="right-image">
            <img src={work2} alt="graphic-image" />
          </div>

        </div>

        {/* Row 2 */}
        <div className="graphic-row reverse">

          <div className="left-image-small">
            <img src={work3} alt="graphic-image" />
          </div>

          <div className="right-image-large">
            <img src={work4} alt="graphic-image" />
          </div>

        </div>

      </div>
    </section>
  );
}

export default GraphicWork;