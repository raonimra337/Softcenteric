
import "./work.css";

import work1 from "../../assets/Services-images/wd.png";
import work2 from "../../assets/Services-images/wd1.png";
import work3 from "../../assets/Services-images/wd.png";
import work4 from "../../assets/Services-images/wd1.png";

const projects = [
    {
        id: 1,
        title: "Euro Travel",
        image: work1,
        link: "https://example.com/euro-travel",
    },
    {
        id: 2,
        title: "Majin Travel",
        image: work2,
        link: "https://example.com/majin-travel",
    },
    {
        id: 3,
        title: "Scotia Travels",
        image: work3,
        link: "https://example.com/scotia-travels",
    },
    {
        id: 4,
        title: "Freshway Cafe",
        image: work4,
        link: "https://example.com/freshway-cafe",
    },
];

function Work() {
    return (
        <section className="work-section1">
            <div className="container-fluid">
                <h2 className="work-title text-center">
                    <span className="line"></span> Our Works
                </h2>

                <div className="row g-4 p-5">
                    {projects.map(({ id, title, image, link }) => (
                        <div className="col-lg-6 col-md-6" key={id}>
                            <div className="work-card">
                                <img
                                    src={image}
                                    alt={title}
                                    className="work-image"
                                    loading="lazy"
                                />

                                <div className="work-overlay">
                                    <a
                                        href={link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <button type="button" className="btn btn-light">
                                            View Project
                                        </button>
                                    </a>
                                </div>
                            </div>

                            <h5 className="title text-center">
                                {title}
                            </h5>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Work;