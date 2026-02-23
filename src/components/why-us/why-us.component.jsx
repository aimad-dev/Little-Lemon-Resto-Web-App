import "./why-us.style.css";

import imageMarioAndAdrian from "../../assets/images/Mario-and-Adrian-A.jpg";
import imageRestaurantChef from "../../assets/images/restaurant-chef.png";
import { useEffect, useRef } from "react";

const WhyUs = () => {
  const whyUsRef = useRef(null);

  useEffect(() => {
    const scrollHandler = () => {
      const targetPosition = whyUsRef.current.getBoundingClientRect().top;
      const triggerPosition = window.innerHeight - targetPosition / 2;
      let scrollPosition = window.scrollY;

      const image1 = document.querySelector(".image1");
      
      if (image1) {
        if (scrollPosition > triggerPosition) {
          image1.style.transform = "translateY(-50%) scale(1.05)";
        } else {
          image1.style.transform = "translateY(-50%)";
        }
      }
    };

    window.addEventListener("scroll", scrollHandler);

    return () => {
      window.removeEventListener("scroll", scrollHandler);
    };
  }, []);

  return (
    <div className="why-us-container" ref={whyUsRef}>
      <div className="images-container">
        <div className="images-wrapper">
          <img
            src={imageRestaurantChef}
            alt="Restaurant Chef"
            className="image image1"
          />
        </div>
      </div>
      <div className="overview-container">
        <h1 className="title">Little Lemon</h1>
        <h3 className="subtitle">Texas</h3>
        <p>
          At <strong>Little Lemon</strong>, we bring the vibrant tastes of the
          Mediterranean to your table. Each dish is thoughtfully prepared using
          time-honored recipes and the finest ingredients, creating an
          unforgettable dining experience.
        </p>
        <p>
          Behind every plate are Chef Mario and Chef Adrian, two passionate
          culinary artists who have dedicated their careers to mastering
          Mediterranean flavors. Their combined expertise and innovative
          approach ensure that every bite tells a story of tradition and
          excellence.
        </p>
        <p>
          Come discover what makes Little Lemon special – where exceptional food
          meets genuine hospitality.
        </p>
      </div>
    </div>
  );
};

export default WhyUs;
