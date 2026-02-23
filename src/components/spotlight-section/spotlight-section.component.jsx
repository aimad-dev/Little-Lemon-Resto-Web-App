import { useNavigate } from "react-router-dom";

import bannerImage from "../../assets/images/shrimp_risotto_main_plate.png";

import "./spotlight-section.style.css";

const SpotlightSection = () => {
  const navigate = useNavigate();

  const handleGoToReserveTable = (e) => {
    e.preventDefault();
    navigate("/booking");
  };

  return (
    <section className="spotlight-section-container">
      <div className="spotlight-outer-container">
        <div className="spotlight-inner-container">
          <div className="image-container">
            <img src={bannerImage} alt="Shrimp Risotto Plate rpl" />
          </div>
          <div className="spotlight-info-container">
            <div className="text-container">
              <h1 id="intro-title">Little Lemon</h1>
              <h3 className="intro-subtitle">Texas</h3>
              <p className="intro-text">
                Experience authentic Mediterranean cuisine in a warm, inviting atmosphere
                where tradition meets culinary excellence.
              </p>
            </div>
            <div className="reserve-a-table-btn-container">
              <button
                className="reserve-a-table-btn"
                onClick={handleGoToReserveTable}
              >
                Reserve a Table
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpotlightSection;
