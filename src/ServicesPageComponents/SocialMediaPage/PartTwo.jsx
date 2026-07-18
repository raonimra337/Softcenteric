import "./part2.css";
import { Link } from "react-router-dom";

import smm1 from "../../assets/Services-images/smm1.png";
import smm2 from "../../assets/Services-images/smm2.png";
import smm3 from "../../assets/Services-images/smm3.png";
import smm4 from "../../assets/Services-images/smm4.png";
import smm5 from "../../assets/Services-images/smm5.png";


const works = [
    {
        id: 1,
        img: smm1,
        className: "item1",
        link: "/social-media-strategy"
    },

    {
        id: 2,
        img: smm2,
        className: "item2",
        link: "/content-marketing"
    },

    {
        id: 3,
        img: smm3,
        className: "item3",
        link: "/social-media-management"
    },

    {
        id: 4,
        img: smm4,
        className: "item4",
        link: "/paid-social-ads"
    },

    {
        id: 5,
        img: smm5,
        className: "item5",
        link: "/brand-growth"
    },
];


export default function PartTwo() {
    return (
        <section className="portfolio">

            <h2>
    <span className="heading-line"></span>
    Our Works
</h2>

            <div className="portfolioGrid">

                {works.map((work) => (

                    <Link
                        to={work.link}
                        className={`card ${work.className}`}
                        key={work.id}
                    >

                        <img
                            src={work.img}
                            alt="Softcentric Work"
                        />

                        {/* <div className="overlay">
                            <h3>Softcentric</h3>
                            <span>View Project ↗</span>
                        </div> */}

                    </Link>

                ))}

            </div>

        </section>
    );
}