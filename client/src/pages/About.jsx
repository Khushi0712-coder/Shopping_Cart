import React from "react";
import "./About.css"; // if you have a CSS file
import aboutimg from "../assets/about.avif"
const About = () => {
  return (
    <div className="aboutPage">
      <div className="aboutContainer">
        
        <div className="aboutImage">
          <img
            src={aboutimg}
            alt="Premium Saffron"
          />
        </div>

        <div className="aboutContent">
          <h2>About Our Brand</h2>
          <p>
            We bring you the finest quality saffron, hand-picked from trusted farms 
            and carefully processed to preserve its rich aroma, vibrant color, 
            and natural purity.
          </p>

          <p>
            Our mission is to deliver authentic saffron that enhances your cooking, 
            boosts wellness, and adds a touch of luxury to your everyday life.
          </p>

          <p>
            With a commitment to purity and excellence, our saffron undergoes 
            strict quality checks to ensure that every strand you receive 
            is 100% natural and premium grade.
          </p>
        </div>

      </div>
    </div>
  );
};

export default About;
