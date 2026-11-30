import "./style.css";
import SliderTabMobile from "./slider-mobile";
import CenterMode from "./CenterMode";

const FindOneApplication = () => {
  return (
    <>
      <div className="one-application-wrappers">
        <div className="one-application-sec">
          <div className="application-heading">
            <h3>All-in-One Software </h3>
          </div>
          <div className="to-replace-bold-text">
            <span className="replace-text replace-text-fonts">
              for Business Management
            </span>
            <p>MeMate combines essential business tools into one integrated system, eliminating duplication, delays, and data gaps.</p>
          </div>
        </div>

        <div className="desktop-slider">
          <CenterMode />
        </div>
        <div className="mobile-slider">
          <SliderTabMobile />
        </div>
      </div>
    </>
  );
};

export default FindOneApplication;
