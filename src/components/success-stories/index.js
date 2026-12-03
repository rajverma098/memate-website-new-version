import React from "react";
import "./style.css";
import SliderStories from "./center-mode";
import Link from 'next/link';
import WhiteButtonWithoutGradient from "../../layout/hover-button/WhiteButtonWithoutGradient";
import DarkMemateBlackBut from "@/layout/hover-button/DarkMemateBlackBut";

const SuccessStories = () => {
  return (
   <>
    <div className="slider-section1 slider-section1FF" >
      <div className="success-stories1 success-stories1Bottom">
        <div className="bottom-management">
          <div className="SStoriesHead sequel_sans">Success Stories</div>
          <p>Here are a few stories from Australian companies using meMate <br /> and how it has worked for them.</p>
          <div className="request-btn request-btn-center boxButtonGapSpace">
            <DarkMemateBlackBut
      link2="/customer-stories"
      buttonTextlight="Real Examples"
      showButton2={true}
    />
      </div>
        </div>
        <SliderStories /> 
      </div>
    </div>
   </>
  );
};

export default SuccessStories;
