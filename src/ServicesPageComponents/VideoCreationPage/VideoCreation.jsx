import "./video.css";
import VideoQA from "./VideoQA";
import VideoResult from "./VideoResult";
import VideoWork from "./VideoWork";

function VideoCreation() {
    return (
        <section>
            <div className="container-fluid" id="video">

                <div className="video-content">

                    <span className="hero-tag">
                        VIDEO CREATION
                    </span>

                    <h1>
                        Bring Your Brand to Life Through
                        <span> Professional Video Creation</span>
                    </h1>

                    <p>
                        In today's digital landscape, video is one of the most effective ways
                        to capture attention and communicate your brand's message. At
                        <strong> Softcentric</strong>, we create high-quality promotional, 
                        corporate, product, and social media videos that engage audiences, 
                        strengthen brand identity, and help businesses connect with their 
                        customers.
                    </p>

                    <p>
                        Our creative team transforms ideas into compelling visual stories 
                        that leave a lasting impression. From promotional campaigns and 
                        product showcases to corporate presentations and social media reels, 
                        we produce videos that increase brand awareness, drive engagement, 
                        and support your marketing goals across every digital platform.
                    </p>

                </div>

            </div>

            <VideoWork />
            <VideoQA />
            <VideoResult />
        </section>
    );
}

export default VideoCreation;