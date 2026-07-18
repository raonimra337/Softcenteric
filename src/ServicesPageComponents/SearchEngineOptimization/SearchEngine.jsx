import AdditionalBenefit from "./AdditionalBenefit";
import "./searchEngine.css"
import SeoBenefit from "./SeoBenefit";
import SeoProcess from "./SeoProcess";
import SeoResult from "./SeoResult";


function SeoAbout() {
    return (
        <section>
            <div className="container-fluid" id="SEO">

                <div className="search-engine">
                    <h2>
                        Rank Higher and Grow Your Business with
                        <span> the Best SEO Services</span>
                    </h2>

                    <p>
                        Search Engine Optimization (SEO) is the foundation of long-term online
                        success. Without a strong SEO strategy, your website can remain
                        invisible to potential customers, allowing competitors to capture
                        valuable traffic and business opportunities.
                        <br /><br />
                        At <span>Softcentric</span>, we provide result-driven SEO services that
                        improve your website's visibility across leading search engines like
                        Google and Bing. Our approach combines keyword research, on-page
                        optimization, technical SEO, quality content, and authoritative link
                        building to help your business achieve sustainable growth.
                        <br /><br />
                        Whether you're a startup, local business, or enterprise, our SEO
                        specialists create customized strategies that increase organic
                        traffic, improve search rankings, and connect your business with the
                        right audience. Our goal is to strengthen your online presence,
                        generate qualified leads, and deliver measurable business growth.
                    </p>
                </div>

            </div>

            <SeoResult />
            <SeoBenefit />
            <AdditionalBenefit />
            <SeoProcess />
        </section>
    );
}

export default SeoAbout;