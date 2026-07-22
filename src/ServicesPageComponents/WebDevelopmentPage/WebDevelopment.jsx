import "./webDevelopment.css";
import WebQA from "./WebQA";
import WebType from "./WebType";
import Work from "./Work";

function WebDevelopment() {
  
  return (
    <section>

      <div className="container-fluid" id="web-development-intro">

        <div className="web-dev">

          <h3>
            WEB DEVELOPMENT
          </h3>

          <h1>
          Why Modern Web Development Goes 
          <span className="ps-2"> Beyond Just a Website</span>
        </h1>


        <p>
          A successful website is more than just an attractive design. 
          It should deliver seamless experiences, powerful performance, 
          and real business growth.
        </p>
        </div>


        <div className="web-dev-content">

          <h2>
            Beyond Just Digital Presence
          </h2>


          <p>
            At Softcentric, we create innovative web solutions that combine 
            creative design, advanced technologies, and smooth functionality. 
            Our websites are built to engage users, strengthen brands, 
            and help businesses achieve their digital goals.
          </p>

        </div>


      </div>

      <Work />
      <WebQA />
      <WebType />

    </section>
  );
}

export default WebDevelopment;