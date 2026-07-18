import "./part4.css";

const services = [
    {
        title: "Branding and Identity Design",
        desc: "This type focuses on creating a distinctive visual identity for a brand. It includes designing elements such as logos, color schemes, typography, and brand guidelines. ",
    },
    {
        title: "Marketing and Advertising Design",
        desc: "Marketing and advertising design involves creating visual content for promotional purposes. This includes designing advertisements, brochures, flyers, posters, and digital ads. ",
    },
    {
        title: "Web and App Design",
        desc: "Web and app design is all about developing interfaces that are both visually attractive and easy to navigate, enhancing the user experience on websites and mobile applications.",
    },
    {
        title: "Print Design",
        desc: "Print design is concerned with creating physical materials that are produced through printing. This includes items like business cards, posters, packaging, and brochures.",
    },
    {
        title: "Environmental Design",
        desc: "Environmental design focuses on designing physical spaces and signage to enhance user experience and navigation. This includes creating wayfinding systems, exhibition displays, and interior graphics. ",
    },
    {
        title: "Motion Graphics",
        desc: "Motion graphics combines graphic design services with animation to create dynamic visual content. it includes elements like animated videos, dynamic title sequences, and engaging explainer videos.",
    },
    {
        title: "User Interface (UI) Design",
        desc: "Best UI design services concentrate on the visual elements of digital interfaces, including buttons, menus, and layouts. The aim is to develop intuitive and attractive interfaces that ensure smooth and pleasant interactions with digital products",
    },
    {
        title: "User Experience (UX) Design",
        desc: "UX design supports UI design to optimize the overall user journey with a product. It includes the best services such as understanding user requirements, designing wireframes, crafting prototypes, and conducting usability tests.",
    },
];

const PartFour = () => {
    return (
        <section className="softServices">
            <div className="container-fluid">

                <div className="softHeading">
                    <h2>From Creative Ideas To<br />
                       <span> Digital Success</span>
                    </h2>

                    <p>
                        Softcentric delivers innovative digital solutions that combine creativity,
                        technology, and strategy to help businesses establish a powerful online
                        presence and achieve sustainable growth.
                    </p>
                </div>

                <div className="softGrid">
                    {services.map((item, index) => (
                        <div className="softCard" key={index}>
                            <h4>{item.title}</h4>
                            <p>{item.desc}</p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default PartFour;