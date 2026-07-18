import "./videowork.css";

import video1 from "../../assets/services-videos/video1.mp4";
import video2 from "../../assets/services-videos/video2.mp4";
import video3 from "../../assets/services-videos/video3.mp4";
import video4 from "../../assets/services-videos/video4.mp4";

const videos = [
    { id: 1, src: video1 },
    { id: 2, src: video2 },
    { id: 3, src: video3 },
    { id: 4, src: video4 },
];

function VideoWork() {
    return (
        <section>
            <div className="container-fluid" id="video-work">

                <div className="work-heading">

                    <div className="heading-line"></div>

                    <h2>Our Works</h2>

                </div>

                <div className="video-grid">

                    {videos.map((video) => (
                        <div className="video-card" key={video.id}>

                            <video
                                src={video.src}
                                controls
                                preload="metadata"
                            ></video>

                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
}

export default VideoWork;