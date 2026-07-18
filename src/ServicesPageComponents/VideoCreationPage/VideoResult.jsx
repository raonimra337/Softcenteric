import "./videoResult.css";

function VideoResult() {
    return (
        <section className="video-results">
            <div className="container-fluid">
                <div className="video-results">
                    <h2>
                        The Results You Can Expect from
                        <span> Video Advertising</span>
                    </h2>

                    <div className="results-line"></div>

                    <div className="result-row">
                        <div className="result-number">01</div>

                        <div className="result-title">
                            Better Conversion 
                            <br />Rates
                        </div>

                        <div className="result-desc">
                            Video ads can drive higher conversion rates, whether it’s
                            getting people to sign up for your newsletter or complete
                            a purchase.
                        </div>
                    </div>

                    <div className="result-row">
                        <div className="result-number">02</div>

                        <div className="result-title">
                            Higher Audience Engagement
                        </div>

                        <div className="result-desc">
                            Creative and visually compelling videos capture attention,
                            encourage interaction, and keep your audience engaged from
                            the first second to the last.
                        </div>
                    </div>

                    <div className="result-row">
                        <div className="result-number">03</div>

                        <div className="result-title">

                            Stronger Customer 
                            <br />Loyalty
                        </div>

                        <div className="result-desc">
                            Emotional storytelling helps customers form a deeper
                            connection with your brand, increasing the likelihood
                            of them becoming repeat buyers.
                        </div>
                    </div>
                </div>

            </div>

        </section>
    );
}

export default VideoResult;